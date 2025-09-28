// Contract test for PUT /albums/{id} - Album Service updateAlbum
import { describe, it, expect, beforeEach } from 'vitest'
import { AlbumService } from '../../src/services/AlbumService.js'

describe('AlbumService - PUT /albums/{id} Contract', () => {
  let albumService
  let existingAlbum

  beforeEach(async () => {
    albumService = new AlbumService()
    existingAlbum = await albumService.createAlbum({
      title: 'Original Title',
      date: '2025-06-15'
    })
  })

  it('should update album title', async () => {
    const updateRequest = {
      title: 'Updated Title'
    }

    const result = await albumService.updateAlbum(existingAlbum.id, updateRequest)

    expect(result).toHaveProperty('id', existingAlbum.id)
    expect(result).toHaveProperty('title', 'Updated Title')
    expect(result).toHaveProperty('date', existingAlbum.date) // Should not change
    expect(result).toHaveProperty('updatedAt')
    expect(new Date(result.updatedAt).getTime()).toBeGreaterThan(new Date(existingAlbum.updatedAt).getTime())
  })

  it('should update album date', async () => {
    const updateRequest = {
      date: '2025-07-01'
    }

    const result = await albumService.updateAlbum(existingAlbum.id, updateRequest)

    expect(result).toHaveProperty('id', existingAlbum.id)
    expect(result).toHaveProperty('title', existingAlbum.title) // Should not change
    expect(result).toHaveProperty('date', '2025-07-01')
    expect(result).toHaveProperty('updatedAt')
  })

  it('should update both title and date', async () => {
    const updateRequest = {
      title: 'New Title',
      date: '2025-07-01'
    }

    const result = await albumService.updateAlbum(existingAlbum.id, updateRequest)

    expect(result).toHaveProperty('title', 'New Title')
    expect(result).toHaveProperty('date', '2025-07-01')
  })

  it('should reject update with invalid album ID', async () => {
    const updateRequest = {
      title: 'Updated Title'
    }

    await expect(albumService.updateAlbum('invalid-id', updateRequest))
      .rejects
      .toThrow(/album.*not found/i)
  })

  it('should reject update with non-existent album ID', async () => {
    const updateRequest = {
      title: 'Updated Title'
    }

    const nonExistentId = '123e4567-e89b-12d3-a456-426614174999'

    await expect(albumService.updateAlbum(nonExistentId, updateRequest))
      .rejects
      .toThrow(/album.*not found/i)
  })

  it('should reject invalid title update - empty string', async () => {
    const updateRequest = {
      title: ''
    }

    await expect(albumService.updateAlbum(existingAlbum.id, updateRequest))
      .rejects
      .toThrow(/title.*empty/i)
  })

  it('should reject invalid title update - too long', async () => {
    const updateRequest = {
      title: 'a'.repeat(101)
    }

    await expect(albumService.updateAlbum(existingAlbum.id, updateRequest))
      .rejects
      .toThrow(/title.*long/i)
  })

  it('should reject invalid date update - wrong format', async () => {
    const updateRequest = {
      date: '2025/07/01'
    }

    await expect(albumService.updateAlbum(existingAlbum.id, updateRequest))
      .rejects
      .toThrow(/date.*format/i)
  })

  it('should reject date update that conflicts with existing album', async () => {
    // Create another album
    const secondAlbum = await albumService.createAlbum({
      title: 'Second Album',
      date: '2025-07-01'
    })

    // Try to update first album to use second album's date
    const updateRequest = {
      date: '2025-07-01'
    }

    await expect(albumService.updateAlbum(existingAlbum.id, updateRequest))
      .rejects
      .toThrow(/date.*exists/i)
  })

  it('should allow updating to same date (no change)', async () => {
    const updateRequest = {
      date: existingAlbum.date
    }

    const result = await albumService.updateAlbum(existingAlbum.id, updateRequest)

    expect(result).toHaveProperty('date', existingAlbum.date)
  })

  it('should trim whitespace from title update', async () => {
    const updateRequest = {
      title: '  Updated Title  '
    }

    const result = await albumService.updateAlbum(existingAlbum.id, updateRequest)

    expect(result.title).toBe('Updated Title')
  })

  it('should preserve other fields during update', async () => {
    const updateRequest = {
      title: 'New Title'
    }

    const result = await albumService.updateAlbum(existingAlbum.id, updateRequest)

    expect(result).toHaveProperty('createdAt', existingAlbum.createdAt)
    expect(result).toHaveProperty('displayOrder', existingAlbum.displayOrder)
    expect(result).toHaveProperty('photoCount', existingAlbum.photoCount)
  })
})