# Database Blueprint

This document describes the PostgreSQL schema intended for use with Supabase (Postgres + pgvector).

## Extensions

- `pgvector` — to store embedding vectors for semantic search

Run (as supabase or psql):

```sql
CREATE EXTENSION IF NOT EXISTS "pgvector";
```

## ER Overview

- `users` — application users (linked to Supabase auth)
- `conversations` — conversation threads owned by a user
- `messages` — individual messages in a conversation
- `embeddings` — optional table storing vector embeddings for messages
- `memories` — long-term memory entries (key-value or JSON)
- `sessions` — active sessions/tokens (optional)

Relationships:

- `users` 1 --- \* `conversations`
- `conversations` 1 --- \* `messages`
- `messages` 1 --- 0..1 `embeddings`
- `users` 1 --- \* `memories`

## Recommended Tables (SQL)

```sql
-- Ensure pgvector is available
CREATE EXTENSION IF NOT EXISTS "pgvector";

-- Users (linked to Supabase auth)
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  supabase_user_id text UNIQUE,
  email text,
  username text,
  metadata jsonb,
  created_at timestamptz DEFAULT now()
);

-- Conversations
CREATE TABLE IF NOT EXISTS conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  title text,
  metadata jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Messages
CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid REFERENCES conversations(id) ON DELETE CASCADE,
  role text NOT NULL, -- 'user' | 'assistant' | 'system'
  content text NOT NULL,
  token_count integer,
  created_at timestamptz DEFAULT now()
);

-- Embeddings (pgvector)
CREATE TABLE IF NOT EXISTS embeddings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  message_id uuid REFERENCES messages(id) ON DELETE CASCADE,
  model text,
  vector vector(1536),
  created_at timestamptz DEFAULT now()
);

-- Memories / Long-term notes
CREATE TABLE IF NOT EXISTS memories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  conversation_id uuid REFERENCES conversations(id) ON DELETE CASCADE,
  kind text,
  data jsonb,
  created_at timestamptz DEFAULT now()
);

-- Sessions (optional)
CREATE TABLE IF NOT EXISTS sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  provider text,
  expires_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_messages_conversation ON messages(conversation_id);
CREATE INDEX IF NOT EXISTS idx_embeddings_vector ON embeddings USING ivfflat (vector) WITH (lists = 100);
```

Notes:

- Adjust `vector(1536)` to your embedding dimensionality.
- The `ivfflat` index requires `pgvector` to be configured with appropriate parameters and work_mem tuned for indexing.
- If not using `pgvector`, store embeddings externally (e.g., object storage) and reference IDs here.

## Usage Patterns

- Store messages as the canonical chat history.
- Compute embeddings for assistant/user messages you want to index into memory/semantic search, write them to `embeddings` and link to `messages`.
- For retrieval, query `embeddings` with a similarity search (pgvector `vector <-> query_vector`) and join to `messages`.

## Migration / Seeding

- Provide a `db/schema.sql` file in the repo to apply via `psql` or `supabase db push`.
- Consider using a migration tool (e.g., `pg-migrate`, `sqitch`, or Supabase Migrations).
