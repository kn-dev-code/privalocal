CREATE IF NOT EXISTS TABLE user_table (
    ID BIGINT GENERATED AS ALWAYS IDENTITY PRIMARY KEY,
    username TEXT NOT NULL,
    hash_password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user' CHECK(role IN ('user', 'admin')),
    created_at TIMESTAMPTZ NOT NULL
)