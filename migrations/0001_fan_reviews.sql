CREATE TABLE fan_reviews (
  id INTEGER PRIMARY KEY,
  nickname TEXT CHECK (nickname IS NULL OR length(nickname) BETWEEN 1 AND 40),
  review TEXT NOT NULL CHECK (length(review) BETWEEN 10 AND 2000),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  approved_at TEXT
);

CREATE INDEX fan_reviews_public ON fan_reviews (approved_at DESC, id DESC);
