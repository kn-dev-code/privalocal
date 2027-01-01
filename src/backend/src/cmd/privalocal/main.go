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
	"golang.org/x/term"
)

const (
	tokenPrefix    = "pl_"
	minTokenLength = 20
	maxAttempts    = 3
)

func readToken() (string, error) {
	fd := int(os.Stdin.Fd())
	if !term.IsTerminal(fd) {
		return "", fmt.Errorf("stdin is not a terminal; cannot prompt for token securely")
	}

	for attempt := 1; attempt <= maxAttempts; attempt++ {
		fmt.Printf("API token (starts with %s, input hidden): ", tokenPrefix)
		raw, err := term.ReadPassword(fd)
		fmt.Println()
		if err != nil {
			return "", fmt.Errorf("read token: %w", err)
		}

		input := strings.TrimSpace(string(raw))
		if strings.HasPrefix(input, tokenPrefix) && len(input) >= minTokenLength {
			return input, nil
		}
		fmt.Printf("Invalid token format (%d/%d). Must start with '%s'.\n", attempt, maxAttempts, tokenPrefix)
	}
	return "", fmt.Errorf("too many invalid attempts")
}

func main() {
	rawToken, err := readToken()
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}

	ctx := context.Background()
	conn, resp, err := websocket.Dial(ctx, "ws://localhost:8080/agent/connect", &websocket.DialOptions{
		HTTPHeader: http.Header{
			"Authorization": []string{"Bearer " + rawToken},
		},
	})
	if err != nil {
		if resp != nil && resp.StatusCode == http.StatusUnauthorized {
			log.Fatal("Failed to connect: invalid or revoked token")
		}
		log.Fatalf("Failed to connect: %v", err)
	}
	defer conn.CloseNow()

	fmt.Println("Authenticated and connected! Type a prompt for the agent:")

	in := bufio.NewScanner(os.Stdin)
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
