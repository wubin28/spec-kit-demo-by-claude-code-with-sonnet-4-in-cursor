// Contract test for GET /albums - Album Service getAllAlbums
import { describe, it, expect, beforeEach } from 'vitest'
import { AlbumService } from '../../src/services/AlbumService.js'

describe('AlbumService - GET /albums Contract', () => {
  let albumService

  beforeEach(() => {
    albumService = new AlbumService()
  })

  it('should return empty array when no albums exist', async () => {
    const result = await albumService.getAllAlbums()

    expect(Array.isArray(result)).toBe(true)
    expect(result).toHaveLength(0)
  })

  it('should return array of albums with correct schema', async () => {
    // This test will fail initially as we haven't implemented AlbumService yet
    const mockAlbums = [
      {
        id: '123e4567-e89b-12d3-a456-426614174000',
        title: 'Test Album',
        date: '2025-09-28',
        createdAt: '2025-09-28T10:00:00.000Z',
        updatedAt: '2025-09-28T10:00:00.000Z',
        displayOrder: 0,
        photoCount: 5
      }
    ]

    // Mock the database to return test data
    albumService._mockData = mockAlbums

    const result = await albumService.getAllAlbums()

    expect(Array.isArray(result)).toBe(true)
    expect(result).toHaveLength(1)

    const album = result[0]
    expect(album).toHaveProperty('id')
    expect(album).toHaveProperty('title')
    expect(album).toHaveProperty('date')
    expect(album).toHaveProperty('createdAt')
    expect(album).toHaveProperty('updatedAt')
    expect(album).toHaveProperty('displayOrder')
    expect(album).toHaveProperty('photoCount')

    // Validate data types
    expect(typeof album.id).toBe('string')
    expect(typeof album.title).toBe('string')
    expect(typeof album.date).toBe('string')
    expect(typeof album.createdAt).toBe('string')
    expect(typeof album.updatedAt).toBe('string')
    expect(typeof album.displayOrder).toBe('number')
    expect(typeof album.photoCount).toBe('number')

    // Validate UUID format
    expect(album.id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)

    // Validate date format (YYYY-MM-DD)
    expect(album.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)

    // Validate ISO timestamp format
    expect(album.createdAt).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/)
    expect(album.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/)
  })

  it('should return albums sorted by display order', async () => {
    const mockAlbums = [
      { id: '1', title: 'Second', displayOrder: 1, date: '2025-09-28' },
      { id: '2', title: 'First', displayOrder: 0, date: '2025-09-27' },
      { id: '3', title: 'Third', displayOrder: 2, date: '2025-09-29' }
    ]

    albumService._mockData = mockAlbums

    const result = await albumService.getAllAlbums()

    expect(result[0].title).toBe('First')
    expect(result[1].title).toBe('Second')
    expect(result[2].title).toBe('Third')
  })

  it('should exclude deleted albums', async () => {
    const mockAlbums = [
      { id: '1', title: 'Active', isDeleted: false, date: '2025-09-28' },
      { id: '2', title: 'Deleted', isDeleted: true, date: '2025-09-27' }
    ]

    albumService._mockData = mockAlbums

    const result = await albumService.getAllAlbums()

    expect(result).toHaveLength(1)
    expect(result[0].title).toBe('Active')
  })
})