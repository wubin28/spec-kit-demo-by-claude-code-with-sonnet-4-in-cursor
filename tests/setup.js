// Test environment setup for Vitest
import 'jsdom'

// Mock sql.js for testing
const mockDB = {
  exec: vi.fn(() => []),
  prepare: vi.fn(() => ({
    getAsObject: vi.fn(),
    run: vi.fn(),
    step: vi.fn(),
    free: vi.fn()
  })),
  close: vi.fn()
}

// Mock SQL.js module
vi.mock('sql.js', () => ({
  default: vi.fn(() => Promise.resolve({
    Database: vi.fn(() => mockDB)
  }))
}))

// Mock File API for photo upload testing
global.File = class File {
  constructor(bits, name, options = {}) {
    this.bits = bits
    this.name = name
    this.size = bits.length
    this.type = options.type || ''
    this.lastModified = options.lastModified || Date.now()
  }
}

global.FileReader = class FileReader {
  constructor() {
    this.result = null
    this.error = null
    this.readyState = 0
    this.onload = null
    this.onerror = null
  }

  readAsDataURL(file) {
    setTimeout(() => {
      this.result = `data:${file.type};base64,dGVzdA==` // "test" in base64
      this.readyState = 2
      if (this.onload) this.onload({ target: this })
    }, 0)
  }

  readAsArrayBuffer(file) {
    setTimeout(() => {
      this.result = new ArrayBuffer(file.size)
      this.readyState = 2
      if (this.onload) this.onload({ target: this })
    }, 0)
  }
}

// Mock Intersection Observer for lazy loading tests
global.IntersectionObserver = class IntersectionObserver {
  constructor(callback) {
    this.callback = callback
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}

// Clean up DOM after each test
afterEach(() => {
  document.body.innerHTML = ''
  vi.clearAllMocks()
})