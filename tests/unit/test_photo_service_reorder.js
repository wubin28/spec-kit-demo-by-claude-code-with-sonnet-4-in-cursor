// Contract test for POST /albums/{id}/photos/reorder - Photo Service reorderPhotosInAlbum
import { describe, it, expect, beforeEach } from 'vitest'
import { PhotoService } from '../../src/services/PhotoService.js'

describe('PhotoService - POST /albums/{id}/photos/reorder Contract', () => {
  let photoService

  beforeEach(() => {
    photoService = new PhotoService()
  })

  it('should reorder photos in album', async () => {
    const reorderRequest = {
      photoIds: ['photo1', 'photo2', 'photo3']
    }

    await expect(photoService.reorderPhotosInAlbum('album-id', reorderRequest))
      .resolves
      .not.toThrow()
  })

  it('should reject invalid reorder data', async () => {
    const reorderRequest = {}

    await expect(photoService.reorderPhotosInAlbum('album-id', reorderRequest))
      .rejects
      .toThrow(/photoIds.*required/i)
  })
})