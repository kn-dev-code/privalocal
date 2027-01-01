package user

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
	Pool *pgxpool.Pool
}

// GET user form metrics to user
func (h *Handler) GetJobSpec(res http.ResponseWriter, req *http.Request) {
	userID, ok := req.Context().Value("userId").(string)
	if !ok || userID == "" {
		http.Error(res, "Unauthorized", http.StatusUnauthorized)
		return
	}

	idStr := req.PathValue("id")
	jobID, err := strconv.ParseInt(idStr, 10, 64)
	if err != nil || jobID <= 0 {
		http.Error(res, "Invalid job id", http.StatusBadRequest)
		return
	}

	const query = `
	SELECT id, user_id, target, config, status, error, created_at, started_at, finished_at  FROM
	jobs WHERE user_id = $1 AND target = $2 AND config = $3 AND status = $4,
	error = $5, created_at = $6, started_at = $7, finished_at = $8
	`

	var job jobs.Job

	err = h.Pool.QueryRow(req.Context(), query, userID, jobID).Scan(
		&job.ID,
		&job.UserID,
		&job.Target,
		&job.Config,
		&job.Status,
		&job.Error,
		&job.CreatedAt,
		&job.StartedAt,
		&job.FinishedAt,
	)

	if errors.Is(err,pgx.ErrNoRows) {
		http.Error(res, "Jobs not found", http.StatusNotFound)
		return
	}

	if err != nil {
		http.Error(res, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	jobPayload, err := json.Marshal(res)

	if err != nil {
		http.Error(res, "Payload error", http.StatusBadRequest)
		return
	}

	return jobPayload

	}
func (h *Handler) SendJobMetrics(res http.ResponseWriter, req *http.Request) {
	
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

	err = h.Pool.QueryRow(ctx context.Context(), query, )

	if errors.Is(err, pgx.ErrNoRows) {
		http.Error(res, "No rows related to table", http.StatusNotFound)
		return
	}

	if err != nil {
		http.Error(res, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	
}
