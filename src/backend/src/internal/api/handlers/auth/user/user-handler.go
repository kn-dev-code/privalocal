package api

import (
	"context"
	"encoding/json"
	"privalocal/internal/store/auth"
	"net/http"
	"strconv"
	"errors"
)

type UserGetter interface {
	GetUserById(ctx context.Context, id int64) (auth.User, error)
}

type Handler struct {
	User UserGetter
}

var ErrNotFound = errors.New("Not found")

// GET ME
func (h *Handler) GetUser(res http.ResponseWriter, req *http.Request) {
	userId, err := strconv.ParseInt(req.PathValue("id"), 10, 64)
	if err != nil || userId <= 0 {
		http.Error(res, "Invalid user id", http.StatusBadRequest)
		return 
	}

	user, err := h.User.GetUserById(req.Context(), userId)
	if err != nil {
		if errors.Is(err, ErrNotFound) {
			http.Error(res, "User not found", http.StatusNotFound)
			return
		}
		http.Error(res, "Failed to fetch user", http.StatusInternalServerError)
		return

		res.Header().Set("Content-Type", "application/json")
		json.NewEncoder(res).Encode(user)
	}
}



