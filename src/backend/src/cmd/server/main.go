package main

import (
	"context"
	"errors"
	"log"
	"net/http"
	"strings"
	"time"

	"privalocal/internal/config"
	"privalocal/internal/store/token"

	"github.com/coder/websocket"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

type agentHandler struct {
	pool *pgxpool.Pool
}

func main() {
	ctx := context.Background()

	pool, err := config.PostgresPool(ctx)
	if err != nil {
		log.Fatalf("database: %v", err)
	}
	defer pool.Close()

	h := &agentHandler{pool: pool}

	mux := http.NewServeMux()
	mux.HandleFunc("GET /agent/connect", h.agentConnect)

	server := &http.Server{
		Addr:              ":8080",
		Handler:           mux,
		ReadHeaderTimeout: 5 * time.Second,
	}
	log.Printf("Server is listening on: %s", server.Addr)
	log.Fatal(server.ListenAndServe())
}

func (h *agentHandler) agentConnect(res http.ResponseWriter, req *http.Request) {
	rawToken, ok := strings.CutPrefix(req.Header.Get("Authorization"), "Bearer ")
	rawToken = strings.TrimSpace(rawToken)
	if !ok || !strings.HasPrefix(rawToken, "pl_") {
		http.Error(res, "unauthorized", http.StatusUnauthorized)
		return
	}

	lookupCtx, cancel := context.WithTimeout(req.Context(), 3*time.Second)
	userID, err := token.UserIDByTokenHash(lookupCtx, h.pool, token.HashToken(rawToken))
	cancel()
	if errors.Is(err, pgx.ErrNoRows) {
		http.Error(res, "unauthorized", http.StatusUnauthorized)
		return
	}
	if err != nil {
		log.Printf("token lookup: %v", err)
		http.Error(res, "internal server error", http.StatusInternalServerError)
		return
	}

	conn, err := websocket.Accept(res, req, nil)
	if err != nil {
		log.Printf("accept: %v", err)
		return
	}
	defer conn.CloseNow()
	log.Printf("agent connected (user %s)", userID)

	// Placeholder loop until job dispatch exists. userID scopes every later query.
	ctx := req.Context()
	for {
		_, msg, err := conn.Read(ctx)
		if err != nil {
			log.Printf("agent disconnected: %v", err)
			return
		}
		log.Printf("from agent: %s", msg)

		wCtx, wCancel := context.WithTimeout(ctx, 5*time.Second)
		err = conn.Write(wCtx, websocket.MessageText, []byte("ack: "+string(msg)))
		wCancel()
		if err != nil {
			log.Printf("write: %v", err)
			return
		}
	}
}
