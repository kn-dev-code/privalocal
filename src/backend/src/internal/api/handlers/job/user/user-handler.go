package user

import (
	"encoding/json"
	"errors"
	"net/http"
	"privalocal/internal/store/jobs"
	"strconv"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/coder/websocket"
	"context"
	"time"
	"log"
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

	const q = `
	SELECT id, user_id, target, error, created_at, started_at, finished_at
	FROM jobs
	WHERE id = $1 AND user_id = $2`

	var job jobs.Job
	err = h.Pool.QueryRow(req.Context(), q, jobID, userID).Scan(
		&job.ID,
		&job.UserID,
		&job.Target,
		&job.Status,
		&job.Error,
		&job.CreatedAt,
		&job.StartedAt,
		&job.FinishedAt,
	)

	if errors.Is(err, pgx.ErrNoRows) {
		http.Error(res, "Job not found", http.StatusNotFound)
		return
	}

	if err != nil {
		http.Error(res, "Failed to fetch job", http.StatusInternalServerError)
		return
	}

	res.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(res).Encode(job)

	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	connection, resp, err := websocket.Dial(ctx, "wss://relay.privalocal.dev:443", nil)
	if err != nil {
		log.Fatal("Connection Failed: ")
	}
	}
// Response
// Dialing connections
// POST job metrics to user
func (h *Handler) SendJobMetrics(res http.ResponseWriter, req *http.Request) {
	

}
