-- Photo Album Organization Application Database Schema
-- SQLite database schema for local storage

-- Albums table
CREATE TABLE albums (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  date TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  display_order INTEGER NOT NULL,
  photo_count INTEGER NOT NULL DEFAULT 0,
  is_deleted BOOLEAN NOT NULL DEFAULT 0
);

-- Photos table
CREATE TABLE photos (
  id TEXT PRIMARY KEY,
  filename TEXT NOT NULL,
  filepath TEXT NOT NULL,
  file_size INTEGER NOT NULL,
  mime_type TEXT NOT NULL,
  width INTEGER NOT NULL,
  height INTEGER NOT NULL,
  date_added TEXT NOT NULL,
  date_taken TEXT,
  album_id TEXT NOT NULL,
  display_order INTEGER NOT NULL,
  is_deleted BOOLEAN NOT NULL DEFAULT 0,
  FOREIGN KEY (album_id) REFERENCES albums(id) ON DELETE CASCADE
);

-- User preferences table
CREATE TABLE user_preferences (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  default_view TEXT NOT NULL DEFAULT 'grid',
  thumbnail_size TEXT NOT NULL DEFAULT 'medium',
  sort_order TEXT NOT NULL DEFAULT 'date_desc',
  theme TEXT NOT NULL DEFAULT 'auto',
  show_metadata BOOLEAN NOT NULL DEFAULT 1,
  auto_backup BOOLEAN NOT NULL DEFAULT 0
);

-- Indexes for performance
CREATE INDEX idx_albums_date ON albums(date);
CREATE INDEX idx_albums_display_order ON albums(display_order);
CREATE INDEX idx_photos_album_id ON photos(album_id);
CREATE INDEX idx_photos_display_order ON photos(album_id, display_order);
CREATE INDEX idx_photos_date_added ON photos(date_added);

-- Triggers to maintain photo count
CREATE TRIGGER update_album_photo_count_insert
  AFTER INSERT ON photos
  WHEN NEW.is_deleted = 0
BEGIN
  UPDATE albums
  SET photo_count = photo_count + 1, updated_at = datetime('now')
  WHERE id = NEW.album_id;
END;

CREATE TRIGGER update_album_photo_count_delete
  AFTER UPDATE ON photos
  WHEN OLD.is_deleted = 0 AND NEW.is_deleted = 1
BEGIN
  UPDATE albums
  SET photo_count = photo_count - 1, updated_at = datetime('now')
  WHERE id = NEW.album_id;
END;

CREATE TRIGGER update_album_photo_count_restore
  AFTER UPDATE ON photos
  WHEN OLD.is_deleted = 1 AND NEW.is_deleted = 0
BEGIN
  UPDATE albums
  SET photo_count = photo_count + 1, updated_at = datetime('now')
  WHERE id = NEW.album_id;
END;

-- Insert default user preferences
INSERT INTO user_preferences (id) VALUES (1);