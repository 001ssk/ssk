CREATE TABLE cars (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE faults (
  id SERIAL PRIMARY KEY,
  car_id INTEGER NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  cost_level TEXT NOT NULL CHECK (cost_level IN ('odav', 'kesk', 'kallis')),
  estimate_min INTEGER NOT NULL,
  estimate_max INTEGER NOT NULL,
  tags TEXT[] NOT NULL DEFAULT '{}',
  search_query TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE cars ENABLE ROW LEVEL SECURITY;
ALTER TABLE faults ENABLE ROW LEVEL SECURITY;

CREATE POLICY "cars_select_all" ON cars FOR SELECT TO authenticated USING (true);
CREATE POLICY "cars_insert_all" ON cars FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "faults_select_all" ON faults FOR SELECT TO authenticated USING (true);
CREATE POLICY "faults_insert_all" ON faults FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "faults_update_all" ON faults FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "faults_delete_all" ON faults FOR DELETE TO authenticated USING (true);

CREATE INDEX idx_faults_car_id ON faults(car_id);