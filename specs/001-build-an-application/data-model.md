# Data Model: Photo Album Organization Application

## Core Entities

### Album
```javascript
{
  id: string,           // UUID for unique identification
  title: string,        // User-defined album name
  date: string,         // ISO 8601 date string (YYYY-MM-DD)
  createdAt: string,    // ISO 8601 timestamp
  updatedAt: string,    // ISO 8601 timestamp
  displayOrder: number, // Integer for drag-drop ordering
  photoCount: number    // Cached count for performance
}
```

**Validation Rules**:
- `id`: Required, must be valid UUID v4
- `title`: Required, 1-100 characters, no leading/trailing whitespace
- `date`: Required, must be valid YYYY-MM-DD format
- `displayOrder`: Required, non-negative integer
- `photoCount`: Required, non-negative integer

**Business Rules**:
- Album dates must be unique (one album per date)
- Display order determines position on main page
- Soft delete supported (isDeleted flag)

### Photo
```javascript
{
  id: string,        // UUID for unique identification
  filename: string,  // Original filename with extension
  filepath: string,  // Browser File API path/reference
  fileSize: number,  // Size in bytes
  mimeType: string,  // MIME type (image/jpeg, image/png, etc.)
  width: number,     // Image width in pixels
  height: number,    // Image height in pixels
  dateAdded: string, // ISO 8601 timestamp when added to app
  dateTaken: string, // ISO 8601 timestamp from EXIF (if available)
  albumId: string,   // Foreign key to Album.id
  displayOrder: number // Order within album
}
```

**Validation Rules**:
- `id`: Required, must be valid UUID v4
- `filename`: Required, 1-255 characters, valid filename format
- `fileSize`: Required, must be ≤ 50MB (52,428,800 bytes)
- `mimeType`: Required, must be in allowed list
- `width/height`: Required, positive integers
- `albumId`: Required, must reference existing Album.id

**Business Rules**:
- Photos belong to exactly one album
- Same photo file can be added to multiple albums (different Photo records)
- Display order determines position within album tile grid
- EXIF data extraction for dateTaken (optional)

### User Preferences
```javascript
{
  id: number,          // Primary key (singleton record)
  defaultView: string, // "grid" | "list"
  thumbnailSize: string, // "small" | "medium" | "large"
  sortOrder: string,   // "date_asc" | "date_desc" | "name_asc" | "name_desc"
  theme: string,       // "light" | "dark" | "auto"
  showMetadata: boolean, // Show file info overlays
  autoBackup: boolean  // Enable automatic exports
}
```

## Database Schema (SQLite)

```sql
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
```

## Relationships

### Album → Photos (One-to-Many)
- One album contains zero or more photos
- Photos cannot exist without an album
- Cascade delete: removing album removes all photos
- Album.photoCount maintained via triggers

### State Transitions

### Album States
```
Created → Active → (Archived) → Deleted
```
- **Created**: New album with no photos
- **Active**: Album with 1+ photos, available for operations
- **Archived**: Hidden from main view but not deleted
- **Deleted**: Soft deleted, can be recovered

### Photo States
```
Uploading → Processing → Active → Deleted
```
- **Uploading**: File being read and validated
- **Processing**: Generating thumbnails, extracting metadata
- **Active**: Available for viewing and organization
- **Deleted**: Soft deleted, can be recovered

## Data Validation

### File Type Validation
```javascript
const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/gif'
];
```

### Size Constraints
- Max file size: 50MB per photo
- Max photos per album: 500
- Max albums: 1000
- Max filename length: 255 characters
- Max album title length: 100 characters

### Date Validation
- Album dates must be valid calendar dates
- No future dates allowed for albums
- Date taken can be null if EXIF unavailable
- All timestamps stored in UTC