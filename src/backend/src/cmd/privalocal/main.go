package main

import (
	"bufio"
	"context"
	"fmt"
	"log"
	"net/http"
	"os"
	"strings"

	"github.com/coder/websocket"
)

func main() {
	in := bufio.NewScanner(os.Stdin)
	var rawToken string 
	count := 0

	fmt.Println("Type your API token (starts with pl_) and press Enter:")

	for in.Scan() {
		input := strings.TrimSpace(in.Text())
		if !strings.HasPrefix(input, "pl_") || len(input) != 35  {
			count++
			if count >= 3 {
				fmt.Println("Too many invalid attempts. Exiting.")
				return
			}
			fmt.Printf("Incorrect token notation or length (%d/3). Must start with 'pl_' or length of 35. Try again:\n", count)
			continue
		}

		rawToken = input
		break
	}

	if rawToken == "" {
		return 
	}

	ctx := context.Background()
	conn, _, err := websocket.Dial(ctx, "ws://localhost:8080/agent/connect", &websocket.DialOptions{
		HTTPHeader: http.Header{
			"Authorization": []string{"Bearer " + rawToken},
		},
	})
	if err != nil {
		log.Fatalf("Failed to connect (check if token is valid): %v", err)
	}
	defer conn.CloseNow()

	fmt.Println("Authenticated and connected! Type a prompt for the agent:")

	for in.Scan() {
		prompt := strings.TrimSpace(in.Text())
		if prompt == "" {
			continue
		}

		if err := conn.Write(ctx, websocket.MessageText, []byte(prompt)); err != nil {
			log.Fatalf("write: %v", err)
		}

		_, reply, err := conn.Read(ctx)
		if err != nil {
			log.Fatalf("read: %v", err)
		}
		fmt.Printf("Agent: %s\n", reply)
	}
}