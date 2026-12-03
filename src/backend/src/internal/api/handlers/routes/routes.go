package routes

import (
	"net/http"
	"privalocal/internal/api/handlers/job/user"

	"github.com/jackc/pgx/v5/pgxpool"
)



func JobRouter(pool *pgxpool.Pool) *http.ServeMux {
	mux := http.NewServeMux()

	userHandler := user.Handler{
		Store: pool,
	}
	// GET JOBS FOR USER
	mux.HandleFunc("GET /job/get-jobs", userHandler.GetJobsHandler)
	// POST JOB FOR USER	
	mux.HandleFunc("POST /job/new-job", userHandler.NewJobHandler)
	// UPDATE JOB FOR USER
	mux.HandleFunc("PATCH /job/update-job/{id}", userHandler.UpdateJobHandler)
	// DELETE JOB FOR USER
	mux.HandleFunc("DELETE /job/delete-job/{id}", userHandler.DeleteJobHandler)

	return mux
}