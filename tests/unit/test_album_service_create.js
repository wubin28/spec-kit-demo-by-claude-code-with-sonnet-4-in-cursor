// Contract test for POST /albums - Album Service createAlbum
import { describe, it, expect, beforeEach } from 'vitest'
import { AlbumService } from '../../src/services/AlbumService.js'

describe('AlbumService - POST /albums Contract', () => {
  let albumService

  beforeEach(() => {
    albumService = new AlbumService()
  })

  it('should create album with valid data', async () => {
    const createRequest = {
      title: 'Summer Vacation 2025',
      date: '2025-06-15'
    }

    const result = await albumService.createAlbum(createRequest)

    expect(result).toHaveProperty('id')
    expect(result).toHaveProperty('title', createRequest.title)
    expect(result).toHaveProperty('date', createRequest.date)
    expect(result).toHaveProperty('createdAt')
    expect(result).toHaveProperty('updatedAt')
    expect(result).toHaveProperty('displayOrder')
    expect(result).toHaveProperty('photoCount', 0)

    // Validate generated fields
    expect(typeof result.id).toBe('string')
    expect(result.id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)
    expect(typeof result.displayOrder).toBe('number')
    expect(result.displayOrder).toBeGreaterThanOrEqual(0)
  })

  it('should reject invalid album data - missing title', async () => {
    const createRequest = {
      date: '2025-06-15'
    }

    await expect(albumService.createAlbum(createRequest))
      .rejects
      .toThrow(/title.*required/i)
  })

  it('should reject invalid album data - empty title', async () => {
    const createRequest = {
      title: '',
      date: '2025-06-15'
    }

    await expect(albumService.createAlbum(createRequest))
      .rejects
      .toThrow(/title.*empty/i)
  })

  it('should reject invalid album data - title too long', async () => {
    const createRequest = {
      title: 'a'.repeat(101), // Over 100 character limit
      date: '2025-06-15'
    }

    await expect(albumService.createAlbum(createRequest))
      .rejects
      .toThrow(/title.*long/i)
  })

  it('should reject invalid album data - missing date', async () => {
    const createRequest = {
      title: 'Test Album'
    }

    await expect(albumService.createAlbum(createRequest))
      .rejects
      .toThrow(/date.*required/i)
  })

  it('should reject invalid album data - invalid date format', async () => {
    const createRequest = {
      title: 'Test Album',
      date: '2025/06/15' // Wrong format
    }

    await expect(albumService.createAlbum(createRequest))
      .rejects
      .toThrow(/date.*format/i)
  })

  it('should reject duplicate date', async () => {
    const createRequest = {
      title: 'First Album',
      date: '2025-06-15'
    }

    // Create first album
    await albumService.createAlbum(createRequest)

    // Try to create second album with same date
    const duplicateRequest = {
      title: 'Second Album',
      date: '2025-06-15'
    }

    await expect(albumService.createAlbum(duplicateRequest))
      .rejects
      .toThrow(/date.*exists/i)
  })

  it('should assign incremental display order', async () => {
    const firstAlbum = await albumService.createAlbum({
      title: 'First',
      date: '2025-06-15'
    })

    const secondAlbum = await albumService.createAlbum({
      title: 'Second',
      date: '2025-06-16'
    })

    expect(secondAlbum.displayOrder).toBeGreaterThan(firstAlbum.displayOrder)
  })

  it('should trim whitespace from title', async () => {
    const createRequest = {
      title: '  Summer Vacation  ',
      date: '2025-06-15'
    }

    const result = await albumService.createAlbum(createRequest)

    expect(result.title).toBe('Summer Vacation')
  })
})