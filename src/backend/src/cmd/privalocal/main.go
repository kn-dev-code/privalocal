package privalocal

import (
	"context"
	"net/http"
	"time"
	"github.com/coder/websocket"
	"golang.org/x/term"
	"fmt"
	"os"
	"strings"
)



func websocketConnection(req *http.Request, res http.ResponseWriter) {
// more
	// Sleep or cancel websocket server if time expires
	ctx, cancel := context.WithTimeout(req.Context(), time.Second*60)
	defer cancel()
	connection, _ , err := websocket.Dial(ctx, "wss://relay.privalocal.dev:443", nil)
	fmt.Print("====== Hi! Welcome to Privalocal!")
	fmt.Print("\n")
	fmt.Print("Please enter the commands below:")
	fmt.Print("\n")
	fmt.Print("privalocal login\nAPI Key \nprivalocal connect --allow localhost:3000")
	promptInput, err := 


// Working on 

	if err != nil {
		http.Error(res, "Websocket error", http.StatusBadGateway)
		return
	}
	defer connection.CloseNow()

	connection.Close(websocket.StatusNormalClosure, "")

}