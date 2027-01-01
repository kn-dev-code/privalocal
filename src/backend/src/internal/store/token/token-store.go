package token

import (
	"context"
	"crypto/sha256"
	"encoding/hex"

	"github.com/jackc/pgx/v5/pgxpool"
)

// HashToken returns the lowercase hex sha256 of a raw API token.
// Next.js must store tokens using exactly this encoding.
func HashToken(raw string) string {
	sum := sha256.Sum256([]byte(raw))
	return hex.EncodeToString(sum[:])
}

// UserIDByTokenHash validates a token hash and records its use.
// It returns pgx.ErrNoRows when the token is unknown or revoked.
func UserIDByTokenHash(ctx context.Context, pool *pgxpool.Pool, hash string) (string, error) {
	const query = `
	UPDATE api_token
	SET last_used_at = now()
	WHERE token_hash = $1 AND revoked_at IS NULL
	RETURNING user_id
	`

	var userID string
	if err := pool.QueryRow(ctx, query, hash).Scan(&userID); err != nil {
		return "", err
	}
	return userID, nil
}
