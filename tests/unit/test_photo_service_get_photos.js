// Contract test for GET /albums/{id}/photos - Photo Service getPhotosInAlbum
import { describe, it, expect, beforeEach } from 'vitest'
import { PhotoService } from '../../src/services/PhotoService.js'
import { AlbumService } from '../../src/services/AlbumService.js'

describe('PhotoService - GET /albums/{id}/photos Contract', () => {
  let photoService
  let albumService
  let testAlbum

  beforeEach(async () => {
    photoService = new PhotoService()
    albumService = new AlbumService()
    testAlbum = await albumService.createAlbum({
      title: 'Test Album',
      date: '2025-06-15'
    })
  })

  it('should return empty photos array for album with no photos', async () => {
    const result = await photoService.getPhotosInAlbum(testAlbum.id)

    expect(result).toHaveProperty('photos')
    expect(result).toHaveProperty('total', 0)
    expect(result).toHaveProperty('page', 1)
    expect(result).toHaveProperty('limit')

    expect(Array.isArray(result.photos)).toBe(true)
    expect(result.photos).toHaveLength(0)
  })

  it('should return photos with correct schema', async () => {
    const mockPhotos = [
      {
        id: '123e4567-e89b-12d3-a456-426614174000',
        filename: 'test-photo.jpg',
        filepath: '/path/to/test-photo.jpg',
        fileSize: 1024000,
        mimeType: 'image/jpeg',
        width: 1920,
        height: 1080,
        dateAdded: '2025-09-28T10:00:00.000Z',
        dateTaken: '2025-09-27T15:30:00.000Z',
        albumId: testAlbum.id,
        displayOrder: 0
      }
    ]

    photoService._mockData = mockPhotos

    const result = await photoService.getPhotosInAlbum(testAlbum.id)

    expect(result.photos).toHaveLength(1)
    expect(result.total).toBe(1)

    const photo = result.photos[0]
    expect(photo).toHaveProperty('id')
    expect(photo).toHaveProperty('filename')
    expect(photo).toHaveProperty('filepath')
    expect(photo).toHaveProperty('fileSize')
    expect(photo).toHaveProperty('mimeType')
    expect(photo).toHaveProperty('width')
    expect(photo).toHaveProperty('height')
    expect(photo).toHaveProperty('dateAdded')
    expect(photo).toHaveProperty('dateTaken')
    expect(photo).toHaveProperty('albumId')
    expect(photo).toHaveProperty('displayOrder')

    // Validate data types
    expect(typeof photo.id).toBe('string')
    expect(typeof photo.filename).toBe('string')
    expect(typeof photo.filepath).toBe('string')
    expect(typeof photo.fileSize).toBe('number')
    expect(typeof photo.mimeType).toBe('string')
    expect(typeof photo.width).toBe('number')
    expect(typeof photo.height).toBe('number')
    expect(typeof photo.dateAdded).toBe('string')
    expect(typeof photo.albumId).toBe('string')
    expect(typeof photo.displayOrder).toBe('number')

    // Validate formats
    expect(photo.id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)
    expect(photo.albumId).toBe(testAlbum.id)
    expect(photo.mimeType).toMatch(/^image\//i)
  })

  it('should handle pagination correctly', async () => {
    const mockPhotos = Array.from({ length: 25 }, (_, i) => ({
      id: `photo-${i}`,
      filename: `photo-${i}.jpg`,
      albumId: testAlbum.id,
      displayOrder: i
    }))

    photoService._mockData = mockPhotos

    // Test first page
    const page1 = await photoService.getPhotosInAlbum(testAlbum.id, { page: 1, limit: 10 })
    expect(page1.photos).toHaveLength(10)
    expect(page1.total).toBe(25)
    expect(page1.page).toBe(1)
    expect(page1.limit).toBe(10)

    // Test second page
    const page2 = await photoService.getPhotosInAlbum(testAlbum.id, { page: 2, limit: 10 })
    expect(page2.photos).toHaveLength(10)
    expect(page2.total).toBe(25)
    expect(page2.page).toBe(2)

    // Test last page
    const page3 = await photoService.getPhotosInAlbum(testAlbum.id, { page: 3, limit: 10 })
    expect(page3.photos).toHaveLength(5)
    expect(page3.total).toBe(25)
    expect(page3.page).toBe(3)
  })

  it('should return photos sorted by display order', async () => {
    const mockPhotos = [
      { id: '1', filename: 'third.jpg', displayOrder: 2, albumId: testAlbum.id },
      { id: '2', filename: 'first.jpg', displayOrder: 0, albumId: testAlbum.id },
      { id: '3', filename: 'second.jpg', displayOrder: 1, albumId: testAlbum.id }
    ]

    photoService._mockData = mockPhotos

    const result = await photoService.getPhotosInAlbum(testAlbum.id)

    expect(result.photos[0].filename).toBe('first.jpg')
    expect(result.photos[1].filename).toBe('second.jpg')
    expect(result.photos[2].filename).toBe('third.jpg')
  })

  it('should exclude deleted photos', async () => {
    const mockPhotos = [
      { id: '1', filename: 'active.jpg', isDeleted: false, albumId: testAlbum.id },
      { id: '2', filename: 'deleted.jpg', isDeleted: true, albumId: testAlbum.id }
    ]

    photoService._mockData = mockPhotos

    const result = await photoService.getPhotosInAlbum(testAlbum.id)

    expect(result.photos).toHaveLength(1)
    expect(result.photos[0].filename).toBe('active.jpg')
    expect(result.total).toBe(1)
  })

  it('should reject invalid album ID', async () => {
    await expect(photoService.getPhotosInAlbum('invalid-id'))
      .rejects
      .toThrow(/album.*not found/i)
  })

  it('should reject non-existent album ID', async () => {
    const nonExistentId = '123e4567-e89b-12d3-a456-426614174999'

    await expect(photoService.getPhotosInAlbum(nonExistentId))
      .rejects
      .toThrow(/album.*not found/i)
  })

  it('should handle invalid pagination parameters', async () => {
    // Invalid page number
    await expect(photoService.getPhotosInAlbum(testAlbum.id, { page: 0 }))
      .rejects
      .toThrow(/page.*minimum/i)

    // Invalid limit
    await expect(photoService.getPhotosInAlbum(testAlbum.id, { limit: 0 }))
      .rejects
      .toThrow(/limit.*minimum/i)

    await expect(photoService.getPhotosInAlbum(testAlbum.id, { limit: 101 }))
      .rejects
      .toThrow(/limit.*maximum/i)
  })

  it('should use default pagination values', async () => {
    const result = await photoService.getPhotosInAlbum(testAlbum.id)

    expect(result.page).toBe(1)
    expect(result.limit).toBe(50) // Default limit
  })

  it('should handle empty page beyond available photos', async () => {
    const mockPhotos = [
      { id: '1', filename: 'only.jpg', albumId: testAlbum.id }
    ]

    photoService._mockData = mockPhotos

    const result = await photoService.getPhotosInAlbum(testAlbum.id, { page: 5 })

    expect(result.photos).toHaveLength(0)
    expect(result.total).toBe(1)
    expect(result.page).toBe(5)
  })
})