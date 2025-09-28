// Contract test for POST /albums/reorder - Album Service reorderAlbums
import { describe, it, expect, beforeEach } from 'vitest'
import { AlbumService } from '../../src/services/AlbumService.js'

describe('AlbumService - POST /albums/reorder Contract', () => {
  let albumService
  let albums

  beforeEach(async () => {
    albumService = new AlbumService()
    albums = []

    // Create test albums
    albums.push(await albumService.createAlbum({ title: 'Album A', date: '2025-06-01' }))
    albums.push(await albumService.createAlbum({ title: 'Album B', date: '2025-06-02' }))
    albums.push(await albumService.createAlbum({ title: 'Album C', date: '2025-06-03' }))
  })

  it('should reorder albums according to provided array', async () => {
    const reorderRequest = {
      albumIds: [albums[2].id, albums[0].id, albums[1].id] // C, A, B
    }

    await albumService.reorderAlbums(reorderRequest)

    const reorderedAlbums = await albumService.getAllAlbums()

    expect(reorderedAlbums[0].id).toBe(albums[2].id) // Album C first
    expect(reorderedAlbums[1].id).toBe(albums[0].id) // Album A second
    expect(reorderedAlbums[2].id).toBe(albums[1].id) // Album B third
  })

  it('should update display order values correctly', async () => {
    const reorderRequest = {
      albumIds: [albums[1].id, albums[2].id, albums[0].id] // B, C, A
    }

    await albumService.reorderAlbums(reorderRequest)

    const reorderedAlbums = await albumService.getAllAlbums()

    // Check that display orders are sequential
    expect(reorderedAlbums[0].displayOrder).toBe(0)
    expect(reorderedAlbums[1].displayOrder).toBe(1)
    expect(reorderedAlbums[2].displayOrder).toBe(2)
  })

  it('should reject reorder with missing albumIds', async () => {
    const reorderRequest = {}

    await expect(albumService.reorderAlbums(reorderRequest))
      .rejects
      .toThrow(/albumIds.*required/i)
  })

  it('should reject reorder with non-array albumIds', async () => {
    const reorderRequest = {
      albumIds: 'not-an-array'
    }

    await expect(albumService.reorderAlbums(reorderRequest))
      .rejects
      .toThrow(/albumIds.*array/i)
  })

  it('should reject reorder with empty albumIds array', async () => {
    const reorderRequest = {
      albumIds: []
    }

    await expect(albumService.reorderAlbums(reorderRequest))
      .rejects
      .toThrow(/albumIds.*empty/i)
  })

  it('should reject reorder with invalid album ID format', async () => {
    const reorderRequest = {
      albumIds: ['invalid-id', albums[1].id, albums[2].id]
    }

    await expect(albumService.reorderAlbums(reorderRequest))
      .rejects
      .toThrow(/invalid.*album.*id/i)
  })

  it('should reject reorder with non-existent album ID', async () => {
    const nonExistentId = '123e4567-e89b-12d3-a456-426614174999'
    const reorderRequest = {
      albumIds: [nonExistentId, albums[1].id, albums[2].id]
    }

    await expect(albumService.reorderAlbums(reorderRequest))
      .rejects
      .toThrow(/album.*not found/i)
  })

  it('should reject reorder with duplicate album IDs', async () => {
    const reorderRequest = {
      albumIds: [albums[0].id, albums[1].id, albums[0].id] // Duplicate first album
    }

    await expect(albumService.reorderAlbums(reorderRequest))
      .rejects
      .toThrow(/duplicate.*album/i)
  })

  it('should reject reorder with incomplete album list', async () => {
    const reorderRequest = {
      albumIds: [albums[0].id, albums[1].id] // Missing albums[2]
    }

    await expect(albumService.reorderAlbums(reorderRequest))
      .rejects
      .toThrow(/incomplete.*album.*list/i)
  })

  it('should reject reorder with extra album IDs', async () => {
    const extraId = '123e4567-e89b-12d3-a456-426614174888'
    const reorderRequest = {
      albumIds: [albums[0].id, albums[1].id, albums[2].id, extraId]
    }

    await expect(albumService.reorderAlbums(reorderRequest))
      .rejects
      .toThrow(/album.*not found/i)
  })

  it('should handle single album reorder', async () => {
    // Delete all but one album
    await albumService.deleteAlbum(albums[1].id)
    await albumService.deleteAlbum(albums[2].id)

    const reorderRequest = {
      albumIds: [albums[0].id]
    }

    await expect(albumService.reorderAlbums(reorderRequest))
      .resolves
      .not.toThrow()

    const result = await albumService.getAllAlbums()
    expect(result).toHaveLength(1)
    expect(result[0].displayOrder).toBe(0)
  })

  it('should update updatedAt timestamp for reordered albums', async () => {
    const reorderRequest = {
      albumIds: [albums[2].id, albums[0].id, albums[1].id]
    }

    const originalTimestamps = albums.map(album => album.updatedAt)

    await albumService.reorderAlbums(reorderRequest)

    const updatedAlbums = await albumService.getAllAlbums()

    updatedAlbums.forEach((album, index) => {
      const originalAlbum = albums.find(a => a.id === album.id)
      expect(new Date(album.updatedAt).getTime())
        .toBeGreaterThan(new Date(originalAlbum.updatedAt).getTime())
    })
  })

  it('should return success status (void) on successful reorder', async () => {
    const reorderRequest = {
      albumIds: [albums[1].id, albums[0].id, albums[2].id]
    }

    const result = await albumService.reorderAlbums(reorderRequest)
    expect(result).toBeUndefined()
  })
})