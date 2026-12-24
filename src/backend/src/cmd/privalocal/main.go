package main

import (
	"context"
	"net/http"
	"time"
	"log"
	"github.com/coder/websocket"
	"os"
	"bufio"
	"fmt"
)



func main() {
	ctx := context.Background()
	conn, _,  err := websocket.Dial(ctx, "ws://localhost:8080/agent/connect", &websocket.DialOptions{
		HTTPHeader: http.Header{
			"Authorization": []string{"Bearer test-token"},
		},
	})

	if err != nil {
		log.Fatalf("dial: %v", err)
	}

	defer conn.CloseNow()

	log.Println("connected... type your api token and press enter (ctrl+c to quit)")
	in := bufio.NewScanner(os.Stdin)
	for in.Scan() {
		msg := in.Text()
		
		writeCtx, cancel := context.WithTimeout(ctx, 5*time.Second)
		err := conn.Write(writeCtx, websocket.MessageText, []byte(msg))
		cancel()
		if err != nil {
			log.Fatalf("write: %v", err)
		}

		readCtx, cancelRead := context.WithTimeout(ctx, 5*time.Second)
		_,data,err := conn.Read(readCtx)
		cancelRead()
		if err != nil {
			log.Fatalf("read: %v", err)
		}
		fmt.Printf("server: %s\n", data)
	}

}