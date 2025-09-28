// Contract test for DELETE /photos/{id} - Photo Service removePhotoFromAlbum
import { describe, it, expect, beforeEach } from 'vitest'
import { PhotoService } from '../../src/services/PhotoService.js'

describe('PhotoService - DELETE /photos/{id} Contract', () => {
  let photoService
  let testPhoto

  beforeEach(async () => {
    photoService = new PhotoService()
    const mockFile = new File(['test'], 'test.jpg', { type: 'image/jpeg' })
    testPhoto = await photoService.addPhotoToAlbum('album-id', mockFile)
  })

  it('should remove photo successfully', async () => {
    await expect(photoService.removePhotoFromAlbum(testPhoto.id))
      .resolves
      .not.toThrow()
  })

  it('should reject invalid photo ID', async () => {
    await expect(photoService.removePhotoFromAlbum('invalid-id'))
      .rejects
      .toThrow(/photo.*not found/i)
  })
})