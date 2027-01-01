-- Apply once to the dedicated Pages D1 binding GRUG_AGENT_DB.
-- No names, emails, account details, license codes, passes or IP addresses: passes are kept only as keyed digests.
CREATE TABLE IF NOT EXISTS agent_grants (
  digest TEXT PRIMARY KEY,
  expires INTEGER NOT NULL,
  hour INTEGER NOT NULL,
  print TEXT NOT NULL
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
CREATE TABLE IF NOT EXISTS agent_consents (
  digest TEXT PRIMARY KEY,
  client TEXT NOT NULL,
  redirect TEXT NOT NULL,
  challenge TEXT NOT NULL,
  owner TEXT NOT NULL,
  app TEXT NOT NULL,
  hour INTEGER NOT NULL,
  print TEXT NOT NULL,
  connection TEXT NOT NULL,
  used INTEGER NOT NULL DEFAULT 0,
  expires INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS agent_connections (
  id TEXT PRIMARY KEY,
  owner TEXT NOT NULL,
  app TEXT NOT NULL,
  client TEXT NOT NULL,
  hour INTEGER NOT NULL,
  print TEXT NOT NULL,
  refresh TEXT NOT NULL,
  before TEXT,
  turned INTEGER NOT NULL,
  made INTEGER NOT NULL,
  expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS agent_connections_owner ON agent_connections(owner);
CREATE TABLE IF NOT EXISTS agent_access (
  digest TEXT PRIMARY KEY,
  connection TEXT NOT NULL,
  expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS agent_access_connection ON agent_access(connection);
CREATE TABLE IF NOT EXISTS agent_links (
  digest TEXT PRIMARY KEY,
  connection TEXT NOT NULL,
  file TEXT NOT NULL,
  used INTEGER NOT NULL DEFAULT 0,
  expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS agent_links_connection ON agent_links(connection);
