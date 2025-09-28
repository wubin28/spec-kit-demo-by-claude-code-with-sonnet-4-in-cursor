# Tasks: Photo Album Organization Application

**Input**: Design documents from `/specs/001-build-an-application/`
**Prerequisites**: plan.md (required), research.md, data-model.md, contracts/

## Format: `[ID] [P?] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- Include exact file paths in descriptions

## Path Conventions
- **Single project**: `src/`, `tests/` at repository root
- Paths shown below assume single project structure per plan.md

## Phase 3.1: Setup
- [ ] T001 Create project structure with directories: src/components/, src/models/, src/services/, src/utils/, public/, tests/unit/, tests/integration/, tests/e2e/, database/
- [ ] T002 Initialize Vite project with dependencies: vite, vitest, playwright, sql.js
- [ ] T003 [P] Configure ESLint and Prettier for code quality standards
- [ ] T004 [P] Create database/schema.sql with albums, photos, and user_preferences tables per data-model.md
- [ ] T005 [P] Configure Vitest test environment with SQLite and DOM testing utilities

## Phase 3.2: Tests First (TDD) ⚠️ MUST COMPLETE BEFORE 3.3
**CRITICAL: These tests MUST be written and MUST FAIL before ANY implementation**
- [ ] T006 [P] Contract test GET /albums in tests/unit/test_album_service_get_all.js
- [ ] T007 [P] Contract test POST /albums in tests/unit/test_album_service_create.js
- [ ] T008 [P] Contract test PUT /albums/{id} in tests/unit/test_album_service_update.js
- [ ] T009 [P] Contract test DELETE /albums/{id} in tests/unit/test_album_service_delete.js
- [ ] T010 [P] Contract test POST /albums/reorder in tests/unit/test_album_service_reorder.js
- [ ] T011 [P] Contract test GET /albums/{id}/photos in tests/unit/test_photo_service_get_photos.js
- [ ] T012 [P] Contract test POST /albums/{id}/photos in tests/unit/test_photo_service_add_photo.js
- [ ] T013 [P] Contract test DELETE /photos/{id} in tests/unit/test_photo_service_remove_photo.js
- [ ] T014 [P] Contract test POST /albums/{id}/photos/reorder in tests/unit/test_photo_service_reorder.js
- [ ] T015 [P] Contract test GET /photos/{id}/thumbnail in tests/unit/test_photo_service_thumbnail.js

## Phase 3.3: Core Models (ONLY after tests are failing)
- [ ] T016 [P] Album model class in src/models/Album.js with validation per data-model.md
- [ ] T017 [P] Photo model class in src/models/Photo.js with validation per data-model.md
- [ ] T018 [P] UserPreferences model class in src/models/UserPreferences.js
- [ ] T019 [P] UUID utility functions in src/utils/uuid.js
- [ ] T020 [P] Date validation utilities in src/utils/dateUtils.js

## Phase 3.4: Database Layer
- [ ] T021 DatabaseService class in src/services/DatabaseService.js for SQLite initialization
- [ ] T022 Database migration system in src/services/DatabaseService.js
- [ ] T023 Database connection pooling and error handling in src/services/DatabaseService.js
- [ ] T024 SQL query builder utilities in src/utils/queryBuilder.js
- [ ] T025 Database backup and export functions in src/services/DatabaseService.js

## Phase 3.5: Core Services
- [ ] T026 [P] AlbumService class in src/services/AlbumService.js implementing album contract
- [ ] T027 [P] PhotoService class in src/services/PhotoService.js implementing photo contract
- [ ] T028 File handling utilities in src/utils/fileUtils.js for photo file processing
- [ ] T029 Thumbnail generation service in src/services/ThumbnailService.js
- [ ] T030 EXIF data extraction utilities in src/utils/exifUtils.js

## Phase 3.6: UI Components
- [ ] T031 [P] AlbumGrid component in src/components/AlbumGrid.js for main page album display
- [ ] T032 [P] PhotoTile component in src/components/PhotoTile.js for photo grid display
- [ ] T033 [P] DragDropHandler component in src/components/DragDropHandler.js for reordering
- [ ] T034 [P] AlbumModal component in src/components/AlbumModal.js for album creation/editing
- [ ] T035 [P] PhotoModal component in src/components/PhotoModal.js for full-size photo viewing
- [ ] T036 [P] FileUploader component in src/components/FileUploader.js for photo addition
- [ ] T037 [P] LoadingSpinner component in src/components/LoadingSpinner.js
- [ ] T038 [P] ErrorMessage component in src/components/ErrorMessage.js
- [ ] T039 Main application controller in src/main.js connecting components and services
- [ ] T040 Event handling system in src/utils/eventBus.js for component communication

## Phase 3.7: UI Styling
- [ ] T041 [P] Global CSS styles in public/styles/global.css
- [ ] T042 [P] Album grid layout CSS in public/styles/albums.css
- [ ] T043 [P] Photo tile grid CSS in public/styles/photos.css
- [ ] T044 [P] Modal dialog CSS in public/styles/modals.css
- [ ] T045 [P] Drag and drop visual feedback CSS in public/styles/dragdrop.css
- [ ] T046 [P] Responsive design CSS for mobile/tablet in public/styles/responsive.css
- [ ] T047 [P] Dark/light theme CSS in public/styles/themes.css

## Phase 3.8: Integration Tests
- [ ] T048 [P] Album creation flow integration test in tests/integration/test_album_creation.js
- [ ] T049 [P] Photo upload and display integration test in tests/integration/test_photo_upload.js
- [ ] T050 [P] Album reordering integration test in tests/integration/test_album_reorder.js
- [ ] T051 [P] Photo viewing and navigation integration test in tests/integration/test_photo_viewing.js
- [ ] T052 [P] Album deletion with photos integration test in tests/integration/test_album_deletion.js

## Phase 3.9: End-to-End Tests
- [ ] T053 [P] E2E test: Complete user workflow from album creation to photo viewing in tests/e2e/test_complete_workflow.js
- [ ] T054 [P] E2E test: File upload and drag-drop functionality in tests/e2e/test_file_operations.js
- [ ] T055 [P] E2E test: Database persistence across browser sessions in tests/e2e/test_persistence.js
- [ ] T056 [P] E2E test: Performance with large photo collections in tests/e2e/test_performance.js
- [ ] T057 [P] E2E test: Error handling and recovery in tests/e2e/test_error_handling.js

## Phase 3.10: Performance & Optimization
- [ ] T058 [P] Implement lazy loading for photo tiles in src/components/PhotoTile.js
- [ ] T059 [P] Image optimization and compression in src/services/ThumbnailService.js
- [ ] T060 [P] Virtual scrolling for large albums in src/components/AlbumGrid.js
- [ ] T061 Memory management and cleanup utilities in src/utils/memoryUtils.js
- [ ] T062 Progressive loading strategies in src/services/PhotoService.js

## Phase 3.11: Accessibility & Polish
- [ ] T063 [P] ARIA labels and keyboard navigation in src/components/AlbumGrid.js
- [ ] T064 [P] Screen reader support for photo metadata in src/components/PhotoTile.js
- [ ] T065 [P] High contrast mode support in public/styles/accessibility.css
- [ ] T066 [P] Focus management for modal dialogs in src/components/AlbumModal.js
- [ ] T067 [P] Alternative text generation for photos in src/utils/accessibilityUtils.js

## Phase 3.12: Final Integration
- [ ] T068 Application initialization and routing in src/main.js
- [ ] T069 Error boundary implementation for graceful error handling
- [ ] T070 Configuration management and environment variables
- [ ] T071 Build optimization and production bundle creation
- [ ] T072 Final manual testing checklist execution per quickstart.md

## Dependencies
- Setup (T001-T005) before everything else
- Tests (T006-T015) before implementation (T016+)
- Models (T016-T020) before Services (T021-T030)
- Database (T021-T025) before Services (T026-T030)
- Services (T026-T030) before Components (T031-T040)
- Components (T031-T040) before Integration tests (T048-T052)
- Integration tests before E2E tests (T053-T057)
- Core functionality before Performance (T058-T062) and Accessibility (T063-T067)

## Parallel Example
```
# Launch T006-T015 together (Contract tests):
Task: "Contract test GET /albums in tests/unit/test_album_service_get_all.js"
Task: "Contract test POST /albums in tests/unit/test_album_service_create.js"
Task: "Contract test PUT /albums/{id} in tests/unit/test_album_service_update.js"
Task: "Contract test DELETE /albums/{id} in tests/unit/test_album_service_delete.js"
Task: "Contract test POST /albums/reorder in tests/unit/test_album_service_reorder.js"
```

```
# Launch T016-T020 together (Model classes):
Task: "Album model class in src/models/Album.js with validation per data-model.md"
Task: "Photo model class in src/models/Photo.js with validation per data-model.md"
Task: "UserPreferences model class in src/models/UserPreferences.js"
Task: "UUID utility functions in src/utils/uuid.js"
Task: "Date validation utilities in src/utils/dateUtils.js"
```

```
# Launch T031-T038 together (UI Components):
Task: "AlbumGrid component in src/components/AlbumGrid.js for main page album display"
Task: "PhotoTile component in src/components/PhotoTile.js for photo grid display"
Task: "DragDropHandler component in src/components/DragDropHandler.js for reordering"
Task: "AlbumModal component in src/components/AlbumModal.js for album creation/editing"
Task: "PhotoModal component in src/components/PhotoModal.js for full-size photo viewing"
Task: "FileUploader component in src/components/FileUploader.js for photo addition"
Task: "LoadingSpinner component in src/components/LoadingSpinner.js"
Task: "ErrorMessage component in src/components/ErrorMessage.js"
```

## Notes
- [P] tasks = different files, no dependencies
- Verify tests fail before implementing
- Commit after each task
- All paths relative to repository root
- Follow constitutional TDD requirements: 90% test coverage mandatory

## Validation Checklist
*GATE: Checked by main() before returning*

- [x] All contracts have corresponding tests (T006-T015)
- [x] All entities have model tasks (T016-T018)
- [x] All tests come before implementation (TDD order)
- [x] Parallel tasks truly independent (different files)
- [x] Each task specifies exact file path
- [x] No task modifies same file as another [P] task