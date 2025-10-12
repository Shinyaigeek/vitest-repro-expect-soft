import { describe, it, expect } from 'vitest'

describe('expect.soft without snapshots', () => {
  it('should continue execution after failed assertions with expect.soft', () => {
    let executionContinued = false

    expect.soft({ foo: 'bar' }).toMatchObject({ foo: 'baz' })
    
    executionContinued = true
    expect(executionContinued).toBe(true)
  })

  it('should collect multiple soft assertions', () => {
    let counter = 0

    expect.soft({ foo: 'bar' }).toMatchObject({ foo: 'baz' })
    counter++

    expect.soft([1, 2, 3]).toContain(4)
    counter++

    expect.soft('hello').toBe('world')
    counter++

    expect(counter).toBe(3)
  })

  it('should work with various assertion types', () => {
    let finalCheck = false

    expect.soft(1 + 1).toBe(3)
    expect.soft('test').toMatch(/fail/)
    expect.soft({ a: 1, b: 2 }).toEqual({ a: 2, b: 3 })
    expect.soft([1, 2, 3]).toHaveLength(5)

    finalCheck = true
    expect(finalCheck).toBe(true)
  })
})