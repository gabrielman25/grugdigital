-- Apply once to the dedicated Pages D1 binding GRUG_AGENT_DB.
-- No account details, license codes, bearer credentials or raw IP addresses.
CREATE TABLE IF NOT EXISTS agent_grants (
  digest TEXT PRIMARY KEY,
  expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS agent_grants_expiry ON agent_grants(expires);
CREATE TABLE IF NOT EXISTS agent_limits (
  bucket TEXT PRIMARY KEY,
  uses INTEGER NOT NULL DEFAULT 1,
  expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS agent_limits_expiry ON agent_limits(expires);
CREATE TABLE IF NOT EXISTS agent_models (
  id TEXT PRIMARY KEY,
  meta TEXT NOT NULL,
  packed TEXT NOT NULL,
  expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS agent_models_expiry ON agent_models(expires);
CREATE TABLE IF NOT EXISTS agent_jobs (
  ticket TEXT PRIMARY KEY,
  owner TEXT NOT NULL,
  recipes TEXT NOT NULL,
  expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS agent_jobs_expiry ON agent_jobs(expires);
