-- Add search vector columns for full-text search
ALTER TABLE "Developer" ADD COLUMN IF NOT EXISTS search_vector tsvector;
ALTER TABLE "Project" ADD COLUMN IF NOT EXISTS search_vector tsvector;
ALTER TABLE "Listing" ADD COLUMN IF NOT EXISTS search_vector tsvector;

-- Create indexes for search vectors
CREATE INDEX IF NOT EXISTS idx_developer_search ON "Developer" USING GIN(search_vector);
CREATE INDEX IF NOT EXISTS idx_project_search ON "Project" USING GIN(search_vector);
CREATE INDEX IF NOT EXISTS idx_listing_search ON "Listing" USING GIN(search_vector);

-- Function to update developer search vector
CREATE OR REPLACE FUNCTION update_developer_search_vector() RETURNS trigger AS $$
BEGIN
  NEW.search_vector := 
    setweight(to_tsvector('russian', coalesce(NEW.name, '')), 'A') ||
    setweight(to_tsvector('russian', coalesce(NEW.description, '')), 'B');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function to update project search vector
CREATE OR REPLACE FUNCTION update_project_search_vector() RETURNS trigger AS $$
BEGIN
  NEW.search_vector := 
    setweight(to_tsvector('russian', coalesce(NEW.name, '')), 'A') ||
    setweight(to_tsvector('russian', coalesce(NEW.address, '')), 'A') ||
    setweight(to_tsvector('russian', coalesce(NEW.description, '')), 'B') ||
    setweight(to_tsvector('russian', coalesce(NEW.district, '')), 'C');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function to update listing search vector
CREATE OR REPLACE FUNCTION update_listing_search_vector() RETURNS trigger AS $$
BEGIN
  NEW.search_vector := 
    setweight(to_tsvector('russian', 
      CASE 
        WHEN NEW.room_count = 0 THEN 'студия'
        ELSE NEW.room_count || '-комнатная квартира'
      END
    ), 'A') ||
    setweight(to_tsvector('russian', coalesce(NEW.description, '')), 'B') ||
    setweight(to_tsvector('russian', NEW.area::text || ' м2'), 'C');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers
DROP TRIGGER IF EXISTS developer_search_vector_update ON "Developer";
CREATE TRIGGER developer_search_vector_update 
  BEFORE INSERT OR UPDATE ON "Developer"
  FOR EACH ROW EXECUTE FUNCTION update_developer_search_vector();

DROP TRIGGER IF EXISTS project_search_vector_update ON "Project";
CREATE TRIGGER project_search_vector_update 
  BEFORE INSERT OR UPDATE ON "Project"
  FOR EACH ROW EXECUTE FUNCTION update_project_search_vector();

DROP TRIGGER IF EXISTS listing_search_vector_update ON "Listing";
CREATE TRIGGER listing_search_vector_update 
  BEFORE INSERT OR UPDATE ON "Listing"
  FOR EACH ROW EXECUTE FUNCTION update_listing_search_vector();

-- Update existing records
UPDATE "Developer" SET search_vector = 
  setweight(to_tsvector('russian', coalesce(name, '')), 'A') ||
  setweight(to_tsvector('russian', coalesce(description, '')), 'B');

UPDATE "Project" SET search_vector = 
  setweight(to_tsvector('russian', coalesce(name, '')), 'A') ||
  setweight(to_tsvector('russian', coalesce(address, '')), 'A') ||
  setweight(to_tsvector('russian', coalesce(description, '')), 'B') ||
  setweight(to_tsvector('russian', coalesce(district, '')), 'C');

UPDATE "Listing" SET search_vector = 
  setweight(to_tsvector('russian', 
    CASE 
      WHEN room_count = 0 THEN 'студия'
      ELSE room_count || '-комнатная квартира'
    END
  ), 'A') ||
  setweight(to_tsvector('russian', coalesce(description, '')), 'B') ||
  setweight(to_tsvector('russian', area::text || ' м2'), 'C');

-- Add PostGIS extension for geospatial queries
CREATE EXTENSION IF NOT EXISTS postgis;

-- Add geography columns for spatial indexing
ALTER TABLE "Project" ADD COLUMN IF NOT EXISTS location geography(POINT, 4326);

-- Update location column with lat/lng data
UPDATE "Project" 
SET location = ST_SetSRID(ST_MakePoint(longitude, latitude), 4326)::geography
WHERE latitude IS NOT NULL AND longitude IS NOT NULL;

-- Create spatial index
CREATE INDEX IF NOT EXISTS idx_project_location ON "Project" USING GIST(location);

-- Function for searching projects within radius
CREATE OR REPLACE FUNCTION search_projects_nearby(
  search_lat FLOAT,
  search_lng FLOAT,
  radius_km FLOAT
) RETURNS TABLE (
  id TEXT,
  name TEXT,
  address TEXT,
  distance_km FLOAT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    p.id,
    p.name,
    p.address,
    ST_Distance(p.location, ST_SetSRID(ST_MakePoint(search_lng, search_lat), 4326)::geography) / 1000 as distance_km
  FROM "Project" p
  WHERE ST_DWithin(
    p.location,
    ST_SetSRID(ST_MakePoint(search_lng, search_lat), 4326)::geography,
    radius_km * 1000
  )
  ORDER BY distance_km;
END;
$$ LANGUAGE plpgsql;