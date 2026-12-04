package user

import (
	"net/http"
	"github.com/jackc/pgx/v5/pgxpool"
)

type Handler struct {
	Store *pgxpool.Pool
}

// GET JOB HISTORY
func (h *Handler) GetJobsHandler(res http.ResponseWriter, req *http.Request) {
	
}

// POST NEW JOB
func (h *Handler) NewJobHandler(res http.ResponseWriter, req *http.Request) {

}

// UPDATE NEW JOB
func (h *Handler) UpdateJobHandler(res http.ResponseWriter, req *http.Request) {

}

// DELETE JOB FROM RECORD
func (h *Handler) DeleteJobHandler(res http.ResponseWriter, req *http.Request) {

}