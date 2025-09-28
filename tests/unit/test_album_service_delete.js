// Contract test for DELETE /albums/{id} - Album Service deleteAlbum
import { describe, it, expect, beforeEach } from 'vitest'
import { AlbumService } from '../../src/services/AlbumService.js'

describe('AlbumService - DELETE /albums/{id} Contract', () => {
  let albumService
  let existingAlbum

  beforeEach(async () => {
    albumService = new AlbumService()
    existingAlbum = await albumService.createAlbum({
      title: 'Test Album',
      date: '2025-06-15'
    })
  })

  it('should delete album successfully', async () => {
    await expect(albumService.deleteAlbum(existingAlbum.id))
      .resolves
      .not.toThrow()

    // Album should no longer appear in getAllAlbums
    const albums = await albumService.getAllAlbums()
    expect(albums.find(album => album.id === existingAlbum.id)).toBeUndefined()
  })

  it('should perform soft delete (set isDeleted flag)', async () => {
    await albumService.deleteAlbum(existingAlbum.id)

    // Album should still exist in database but marked as deleted
    const deletedAlbum = await albumService._getAlbumById(existingAlbum.id, { includeDeleted: true })
    expect(deletedAlbum).toHaveProperty('isDeleted', true)
    expect(deletedAlbum).toHaveProperty('updatedAt')
    expect(new Date(deletedAlbum.updatedAt).getTime()).toBeGreaterThan(new Date(existingAlbum.updatedAt).getTime())
  })

  it('should reject delete with invalid album ID', async () => {
    await expect(albumService.deleteAlbum('invalid-id'))
      .rejects
      .toThrow(/album.*not found/i)
  })

  it('should reject delete with non-existent album ID', async () => {
    const nonExistentId = '123e4567-e89b-12d3-a456-426614174999'

    await expect(albumService.deleteAlbum(nonExistentId))
      .rejects
      .toThrow(/album.*not found/i)
  })

  it('should reject delete of already deleted album', async () => {
    // Delete the album first
    await albumService.deleteAlbum(existingAlbum.id)

    // Try to delete again
    await expect(albumService.deleteAlbum(existingAlbum.id))
      .rejects
      .toThrow(/album.*not found/i)
  })

  it('should cascade delete photos when album is deleted', async () => {
    // This assumes photos are associated with the album
    // We'll mock some photos for this test
    const mockPhotos = [
      { id: 'photo1', albumId: existingAlbum.id, filename: 'test1.jpg' },
      { id: 'photo2', albumId: existingAlbum.id, filename: 'test2.jpg' }
    ]

    // Mock photo service to verify cascade delete
    albumService._mockPhotos = mockPhotos

    await albumService.deleteAlbum(existingAlbum.id)

    // Verify photos are also marked as deleted
    const remainingPhotos = await albumService._getPhotosByAlbumId(existingAlbum.id)
    expect(remainingPhotos).toHaveLength(0)
  })

  it('should allow recreation of album with same date after deletion', async () => {
    const originalDate = existingAlbum.date

    // Delete the album
    await albumService.deleteAlbum(existingAlbum.id)

    // Should be able to create new album with same date
    const newAlbum = await albumService.createAlbum({
      title: 'New Album',
      date: originalDate
    })

    expect(newAlbum).toHaveProperty('date', originalDate)
    expect(newAlbum.id).not.toBe(existingAlbum.id)
  })

  it('should update display order of remaining albums after deletion', async () => {
    // Create multiple albums
    const album1 = await albumService.createAlbum({ title: 'Album 1', date: '2025-06-01' })
    const album2 = await albumService.createAlbum({ title: 'Album 2', date: '2025-06-02' })
    const album3 = await albumService.createAlbum({ title: 'Album 3', date: '2025-06-03' })

    // Delete middle album
    await albumService.deleteAlbum(album2.id)

    // Check that remaining albums maintain proper order
    const remainingAlbums = await albumService.getAllAlbums()
    expect(remainingAlbums).toHaveLength(3) // original + 2 new ones (album2 deleted)

    const sortedAlbums = remainingAlbums.sort((a, b) => a.displayOrder - b.displayOrder)
    expect(sortedAlbums.map(a => a.id)).not.toContain(album2.id)
  })

  it('should return 204 status equivalent (void) on successful deletion', async () => {
    const result = await albumService.deleteAlbum(existingAlbum.id)
    expect(result).toBeUndefined()
  })
})