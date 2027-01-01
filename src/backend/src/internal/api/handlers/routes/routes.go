package routes

import (
	"net/http"
	"privalocal/internal/api/handlers/job/user"
	"github.com/jackc/pgx/v5/pgxpool"
)



func JobRouter(pool *pgxpool.Pool) *http.ServeMux {
	h := &user.Handler{Pool: pool}
	mux := http.NewServeMux()
	
	mux.HandleFunc("GET /internal/job/{id}", h.GetJobSpec)
	mux.HandleFunc("POST /internal/jobs{id}/results", h.SendJobMetrics)
	mux.HandleFunc("GET /internal/token", h.)

	return mux
}