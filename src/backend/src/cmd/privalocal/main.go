package main

import (
	"bufio"
	"context"
	"fmt"
	"log"
	"os"
	"strings"
	"time"
	"net/http"
	"github.com/coder/websocket"
)

func main() {
	ctx := context.Background()
	conn, _, err := websocket.Dial(ctx, "ws://localhost:8080/agent/connect", &websocket.DialOptions{
		HTTPHeader: http.Header{
			"Authorization": []string{"Bearer " + rawToken},
		},
	})
	if err != nil {
		log.Fatalf("dial: %v", err)
	}
	defer conn.CloseNow()

	fmt.Println("Connected! Type your API token (starts with pl_) and press Enter:")
	in := bufio.NewScanner(os.Stdin)
	count := 0

	for in.Scan() {
		msg := strings.TrimSpace(in.Text())
		if !strings.HasPrefix(msg, "pl_") {
			count++
			if count >= 3 {
				fmt.Println("Too many invalid attempts. Closing connection.")
				conn.Close(websocket.StatusNormalClosure, "max retries exceeded")
				return
			}
			fmt.Printf("Incorrect token notation (%d/3). Must start with 'pl_'. Try again:\n", count)
			continue
		}

		writeCtx, cancel := context.WithTimeout(ctx, 5*time.Second)
		err := conn.Write(writeCtx, websocket.MessageText, []byte(msg))
		cancel()
		if err != nil {
			log.Fatalf("write: %v", err)
		}

		readCtx, cancelRead := context.WithTimeout(ctx, 5*time.Second)
		_, data, err := conn.Read(readCtx)
		cancelRead()
		if err != nil {
			log.Fatalf("read: %v", err)
		}

		fmt.Printf("server: %s\n", data)
		break 
	}
}
