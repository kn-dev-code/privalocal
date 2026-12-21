package privalocal

import (
	"context"
	"net/http"
	"time"
	"github.com/coder/websocket"
)



func websocketConnection(req *http.Request, res http.ResponseWriter) {

	// Sleep or cancel websocket server if time expires
	ctx, cancel := context.WithTimeout(req.Context(), time.Second*60)
	defer cancel()
	connection, _ , err := websocket.Dial(ctx, "wss://relay.privalocal.dev:443", nil)

	if err != nil {
		http.Error(res, "Websocket error", http.StatusBadGateway)
		return
	}
	defer connection.CloseNow()

	connection.Close(websocket.StatusNormalClosure, "")

}