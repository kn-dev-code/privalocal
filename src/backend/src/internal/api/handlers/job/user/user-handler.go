package user

import (
	"context"
	"encoding/json"
	"errors"
	"log"
	"net/http"
	"privalocal/internal/store/jobs"
	"strconv"
	"strings"
	"time"

	"github.com/coder/websocket"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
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

	}
func (h *Handler) SendJobMetrics(res http.ResponseWriter, req *http.Request) {
	// Check if user is authenticated
	userId, ok := req.Context().Value("userId").(string)

	if !ok || userId == "" {
		http.Error(res, "Unauthenticated", http.StatusUnauthorized)
		return
	}

	// Check existing job id
	idStr := req.PathValue("id")
	jobId, err := strconv.ParseInt(idStr, 10, 64)
	if err != nil || jobId <= 0 {
		http.Error(res, "Invalid job id", http.StatusBadRequest)
		return
	}

	jobStatus := req.PathValue("status")
	if err != nil {
		if jobStatus != "queued" {
			http.Error(res, "Status is already running, or not queued", http.StatusBadRequest)
		}
	}

	const q = `
	SELECT id, user_id, target, config, status, error, created_at, started_at, finished_at
	FROM jobs
	WHERE id = $1 AND user_id = $2 AND target = $3 AND config = $4
	`

	var job jobs.Job
	err = h.Pool.QueryRow(req.Context(), q, jobId, userId, ).Scan(
		// Grab mem addresses fields from User: 
		// 
		// &job.
	)
	
	if errors.Is(err, pgx.ErrNoRows) {
		http.Error(res, "Job not found", http.StatusNotFound)
		return
	}

	if err != nil {
		http.Error(res, "Failed to fetch job", http.StatusInternalServerError)
		return
	}

	// Building web socket connection
	conn, err := websocket.Accept(res, req, nil)
	if err != nil {
		http.Error(res, "Websocket error", http.StatusBadRequest)
		return
	}

	defer conn.CloseNow()

	// Websocket operation
	for {
		ctx, cancelConn := context.WithTimeout(ctx, 60*time.Second)
		conn, _, err := websocket.Dial(ctx, url, nil)

	}

	res.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(res).Encode(job)
}
