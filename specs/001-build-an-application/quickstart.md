# Quickstart Guide: Photo Album Organization Application

## Prerequisites
- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+)
- Node.js 18+ (for development)
- 100MB+ available disk space

## Quick Start

### 1. Development Setup
```bash
# Clone and install dependencies
npm install

# Start development server
npm run dev

# Application opens at http://localhost:5173
```

### 2. First-Time Usage
1. **Launch Application**: Open browser to localhost:5173
2. **Database Initialization**: SQLite database created automatically on first run
3. **Create First Album**: Click "New Album" button on main page
4. **Add Photos**: Drag and drop photos into the album

## Core User Flows

### Creating Your First Album
```
1. Click "New Album" button on main page
2. Enter album title (e.g., "Summer Vacation 2025")
3. Select date (defaults to today)
4. Click "Create Album"
5. Album appears on main page in date order
```

### Adding Photos to Album
```
1. Click on an album to open it
2. Click "Add Photos" button or drag files into drop zone
3. Select multiple photo files (JPEG, PNG, WebP, HEIC)
4. Photos upload and appear as tiles in grid layout
5. Photos automatically ordered by date added
```

### Organizing Albums
```
1. On main page, grab album by its header
2. Drag to desired position
3. Drop to reorder
4. Order persists across browser sessions
```

### Viewing Photos
```
1. Open album by clicking on it
2. Scroll through photo tiles
3. Click any photo tile to view full-size
4. Use arrow keys or swipe to navigate between photos
5. Press ESC or click outside to close full-size view
```

## Testing Scenarios

### Manual Testing Checklist

#### ✅ Album Management
- [ ] Create album with valid title and date
- [ ] Create album with duplicate date (should show error)
- [ ] Drag and drop albums to reorder on main page
- [ ] Delete empty album
- [ ] Attempt to delete album with photos (should confirm)
- [ ] Album order persists after page refresh

#### ✅ Photo Management
- [ ] Add single photo to album
- [ ] Add multiple photos at once
- [ ] View photo tiles in grid layout
- [ ] Click photo tile to view full-size
- [ ] Navigate between photos in full-size view
- [ ] Remove photo from album
- [ ] Same photo added to multiple albums shows as separate entries

#### ✅ File Handling
- [ ] Upload JPEG photo
- [ ] Upload PNG photo
- [ ] Upload WebP photo (if browser supports)
- [ ] Attempt to upload non-image file (should reject)
- [ ] Attempt to upload oversized file >50MB (should reject)
- [ ] Drag and drop files from desktop

#### ✅ Performance Testing
- [ ] Album with 100+ photos loads within 2 seconds
- [ ] Smooth drag and drop with 50+ albums
- [ ] Lazy loading works for large albums
- [ ] Memory usage stays under 100MB with 500+ photos
- [ ] Thumbnail generation completes within 5 seconds

#### ✅ Browser Compatibility
- [ ] Application works in Chrome
- [ ] Application works in Firefox
- [ ] Application works in Safari
- [ ] Graceful degradation in older browsers
- [ ] File API support detection

#### ✅ Accessibility
- [ ] Keyboard navigation through albums
- [ ] Screen reader announces album and photo counts
- [ ] High contrast mode support
- [ ] Focus indicators visible during keyboard navigation
- [ ] Alt text generated for photos

## Development Testing

### Unit Test Commands
```bash
# Run all unit tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

### Integration Test Commands
```bash
# Run integration tests
npm run test:integration

# Run E2E tests with Playwright
npm run test:e2e

# Run E2E tests in headed mode (visible browser)
npm run test:e2e:headed
```

### Expected Test Results
- Unit tests: >90% code coverage
- Integration tests: All user flows pass
- E2E tests: All critical paths functional
- Performance tests: Meet constitutional requirements

## Troubleshooting

### Common Issues

**Database initialization fails**
- Check browser IndexedDB support
- Clear browser storage and reload
- Verify sufficient disk space

**Photos not displaying**
- Verify file format is supported
- Check file size under 50MB limit
- Ensure browser has File API support

**Drag and drop not working**
- Test with different browsers
- Check for JavaScript errors in console
- Verify HTML5 drag/drop API support

**Performance issues**
- Reduce number of photos per album
- Clear browser cache
- Check memory usage in browser dev tools

### Debug Mode
```bash
# Start with debug logging
npm run dev:debug

# Check browser console for detailed logs
# Use browser dev tools Performance tab
```

## Data Management

### Backup Your Data
```bash
# Export album data
npm run export:albums

# Export database
npm run export:db

# Full backup (albums + photos)
npm run backup:full
```

### Import Data
```bash
# Import album data
npm run import:albums backup.json

# Restore from backup
npm run restore backup.zip
```

### Database Location
- Chrome: `~/.config/google-chrome/Default/IndexedDB/`
- Firefox: `~/.mozilla/firefox/[profile]/storage/default/`
- Safari: `~/Library/Safari/Databases/`