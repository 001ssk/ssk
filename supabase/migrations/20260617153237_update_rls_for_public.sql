DROP POLICY IF EXISTS "cars_select_all" ON cars;
DROP POLICY IF EXISTS "faults_select_all" ON faults;

CREATE POLICY "cars_public_select" ON cars FOR SELECT USING (true);
CREATE POLICY "faults_public_select" ON faults FOR SELECT USING (true);