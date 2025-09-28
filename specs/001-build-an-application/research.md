# Research: Photo Album Organization Application

## Technical Unknowns Resolution

### Photo File Format Support
**Decision**: Support JPEG, PNG, WebP, HEIC (where browser supports)
**Rationale**: Cover 95% of common photo formats while maintaining browser compatibility
**Alternatives considered**: RAW format support rejected due to browser limitations and file size

### Maximum File Size Limits
**Decision**: 50MB per photo file
**Rationale**: Balances quality with browser memory constraints and performance
**Alternatives considered**: Unlimited (rejected - memory issues), 10MB (rejected - too restrictive for modern photos)

### Photos Per Album Capacity
**Decision**: 500 photos per album with lazy loading
**Rationale**: Provides ample capacity while maintaining UI performance through virtualization
**Alternatives considered**: Unlimited (rejected - performance), 100 (rejected - too restrictive)

### Search/Filter Capabilities
**Decision**: Basic search by date range and filename
**Rationale**: Covers core use cases without complex indexing requirements
**Alternatives considered**: Full-text search (rejected - over-engineering), no search (rejected - poor UX)

## Technology Stack Research

### SQLite Browser Implementation
**Decision**: Use sql.js (SQLite compiled to WebAssembly)
**Rationale**: Full SQLite compatibility, ACID compliance, no server dependency
**Alternatives considered**: IndexedDB (rejected - complex queries), localStorage (rejected - size limits)

### Drag and Drop Implementation
**Decision**: HTML5 Drag and Drop API with SortableJS for enhanced UX
**Rationale**: Native browser support with polished library for smooth interactions
**Alternatives considered**: Pure HTML5 (rejected - poor UX), React DnD (rejected - adds React dependency)

### Photo Loading and Display
**Decision**: Intersection Observer for lazy loading, Canvas for thumbnail generation
**Rationale**: Optimal performance for large photo collections
**Alternatives considered**: Eager loading (rejected - performance), Server thumbnails (rejected - no server)

### Build and Development Tools
**Decision**: Vite with vanilla JavaScript, Vitest for testing, Playwright for E2E
**Rationale**: Fast development cycle, minimal dependencies, comprehensive testing
**Alternatives considered**: Webpack (rejected - complex config), Jest (rejected - requires more setup)

## Performance Optimization Strategies

### Memory Management
- Thumbnail caching with LRU eviction
- Lazy loading for off-screen images
- Virtual scrolling for large album views
- Progressive image loading

### Database Optimization
- Indexed columns for date and filename searches
- Prepared statements for common queries
- Transaction batching for bulk operations
- Regular VACUUM operations for space reclamation

### UI Responsiveness
- CSS transforms for drag animations (GPU acceleration)
- RequestAnimationFrame for smooth interactions
- Debounced search input
- Optimistic UI updates

## Security and Privacy Considerations

### Local Storage Security
- No photo uploads to external servers
- Metadata only stored in local SQLite
- File access through browser File API only
- No external dependencies for photo processing

### Browser Compatibility
- Feature detection for File API support
- Graceful degradation for older browsers
- Progressive enhancement approach
- Polyfills for essential features only

## Accessibility Requirements

### WCAG 2.1 AA Compliance
- Keyboard navigation for all drag-drop operations
- Screen reader support for photo metadata
- High contrast mode compatibility
- Focus management for modal dialogs

### Interaction Patterns
- Alternative to drag-drop via context menus
- Keyboard shortcuts for common operations
- Clear visual feedback for all actions
- Error messages with actionable guidance