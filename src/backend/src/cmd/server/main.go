package main

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"log"
	"net/http"
	"strings"
	"time"
	"github.com/coder/websocket"
)

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /agent/connect", agentConnect)


	server := &http.Server{
		Addr: ":8080",
		Handler: mux,
		ReadHeaderTimeout: 5 * time.Second,
	}
	log.Println("Server is listening on: %s", server.Addr)
	log.Fatal(server.ListenAndServe())

}


func agentConnect(res http.ResponseWriter, req *http.Request) {
	conn, err := websocket.Accept(res, req, nil)
	if err != nil {
		log.Printf("accept: %v", err)
		return
	}
	defer conn.CloseNow()
	log.Println("agent connected, waiting for auth token...")

	ctx := context.Background()
	readCtx, cancel := context.WithTimeout(ctx, 30*time.Second)
	_, data, err := conn.Read(readCtx)
	cancel()
	if err != nil {
		log.Printf("auth read failed: %v", err)
		return
	}

	rawToken := strings.TrimSpace(string(data))
	if !strings.HasPrefix(rawToken, "pl_") {
		conn.Close(websocket.StatusPolicyViolation, "Invalid token format")
		return
	}

	sum := sha256.Sum256([]byte(rawToken))
	hashedToken := hex.EncodeToString(sum[:])

	log.Printf("Authenticated token hash: %s", hashedToken)

		writeCtx, cancelWrite := context.WithTimeout(ctx, 5*time.Second)
		err = conn.Write(writeCtx, websocket.MessageText, []byte("authenticated"))
		cancelWrite()
		if err != nil {
			log.Printf("write: %v", err)
			return
	}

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
