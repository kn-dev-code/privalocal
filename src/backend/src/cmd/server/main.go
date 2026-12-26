package main

import (
	"net/http"
	"context"
	"log"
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
	log.Println("agent connected...")

	for {
		ctx := req.Context()
		_, data, err := conn.Read(ctx)
		if err != nil {
			log.Printf("agent disconnected: %v", err)
			return
		}
		log.Printf("from agent: %s", data)

		writeCtx, cancel := context.WithTimeout(ctx, 5*time.Second)
		err = conn.Write(writeCtx, websocket.MessageText, []byte("ack: "+string(data)))
		cancel()
		if err != nil {
			log.Printf("write: %v", err)
			return
	}
 }
}