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
	"strings"
	"crypto/sha256"
	"encoding/hex"
	"io"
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
	count := 0
	for in.Scan() {
		msg := strings.TrimSpace(in.Text())
		if !strings.HasPrefix(msg, "pl_") {
			log.Fatalf("Incorrect token notation: %v", err)
			count++
			log.Fatalf("Please try again...")
			if count >= 3 {
				log.Println("Too many invalid attempts. Closing connection.")
				conn.Close(websocket.StatusNormalClosure, "max retries exceeded")
				return
			}
			fmt.Println("Incorrect token notation(%d/3). Please try again:\n", count)
			continue
		}
		count = 0
		hashToken := sha256.New()
		if _, err := io.Copy(hashToken, msg); err != nil {
			log.Fatal(err)
		}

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