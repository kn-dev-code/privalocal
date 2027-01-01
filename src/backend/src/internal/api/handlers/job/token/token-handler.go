package token

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"privalocal/internal/store/jobs"
	"strconv"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
)

type Handler struct {
	Pool pgxpool.Pool
}

func (h *Handler) CreateApiToken(res http.ResponseWriter, req *http.Request) {
	userId, ok := req.Context().Value("userId").(string)

	if !ok || userId == ""{
		http.Error(res, "Unauthorized", http.StatusUnauthorized)
		return
	}
	
	tokenPrefix := "pl_"
	apiToken := tokenPrefix + rand.Text()
	hash := sha256.Sum256([]byte(apiToken))
	hashedToken := hex.EncodeToString(hash[:])

	const query = `
	SELECT // Will add token table for supabase server
	`

	err = h.Pool.QueryRow(ctx context.Context(), query)

	if errors.Is(err, pgx.ErrNoRows) {
		http.Error(res, "No rows related to table", http.StatusNotFound)
		return
	}

	if err != nil {
		http.Error(res, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	
}