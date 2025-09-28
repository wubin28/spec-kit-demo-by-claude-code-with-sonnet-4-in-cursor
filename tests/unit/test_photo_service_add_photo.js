// Contract test for POST /albums/{id}/photos - Photo Service addPhotoToAlbum
import { describe, it, expect, beforeEach } from 'vitest'
import { PhotoService } from '../../src/services/PhotoService.js'
import { AlbumService } from '../../src/services/AlbumService.js'

describe('PhotoService - POST /albums/{id}/photos Contract', () => {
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

  it('should add photo to album successfully', async () => {
    const mockFile = new File(['test'], 'test.jpg', { type: 'image/jpeg' })

    const result = await photoService.addPhotoToAlbum(testAlbum.id, mockFile)

    expect(result).toHaveProperty('id')
    expect(result).toHaveProperty('filename', 'test.jpg')
    expect(result).toHaveProperty('albumId', testAlbum.id)
    expect(result).toHaveProperty('mimeType', 'image/jpeg')
    expect(result).toHaveProperty('displayOrder')
  })

  it('should reject unsupported file types', async () => {
    const mockFile = new File(['test'], 'test.txt', { type: 'text/plain' })

    await expect(photoService.addPhotoToAlbum(testAlbum.id, mockFile))
      .rejects
      .toThrow(/unsupported.*file.*type/i)
  })

  it('should reject files exceeding size limit', async () => {
    const largeFile = new File(['x'.repeat(52428801)], 'large.jpg', { type: 'image/jpeg' })

    await expect(photoService.addPhotoToAlbum(testAlbum.id, largeFile))
      .rejects
      .toThrow(/file.*too.*large/i)
  })
})