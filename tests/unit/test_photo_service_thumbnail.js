// Contract test for GET /photos/{id}/thumbnail - Photo Service getPhotoThumbnail
import { describe, it, expect, beforeEach } from 'vitest'
import { PhotoService } from '../../src/services/PhotoService.js'

describe('PhotoService - GET /photos/{id}/thumbnail Contract', () => {
  let photoService

  beforeEach(() => {
    photoService = new PhotoService()
  })

  it('should return thumbnail for valid photo', async () => {
    const result = await photoService.getPhotoThumbnail('photo-id', { size: 'medium' })

    expect(result).toBeInstanceOf(Blob)
    expect(result.type).toMatch(/^image\//i)
  })

  it('should reject invalid photo ID', async () => {
    await expect(photoService.getPhotoThumbnail('invalid-id'))
      .rejects
      .toThrow(/photo.*not found/i)
  })

  it('should handle different thumbnail sizes', async () => {
    const sizes = ['small', 'medium', 'large']

    for (const size of sizes) {
      await expect(photoService.getPhotoThumbnail('photo-id', { size }))
        .resolves
        .toBeInstanceOf(Blob)
    }
  })
})