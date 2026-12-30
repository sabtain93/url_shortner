CREATE TABLE links (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code text NOT NULL UNIQUE,
  url text NOT NULL,
  owner text NOT NULL,
  click_count integer NOT NULL DEFAULT 0 CHECK (click_count >= 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE click_events (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  link_id bigint NOT NULL REFERENCES links (id) ON DELETE RESTRICT,
  clicked_at timestamptz NOT NULL DEFAULT now()
);
