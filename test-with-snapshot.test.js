import { describe, it, expect } from 'vitest'

describe('expect.soft with snapshots (reproducing issue #8673)', () => {
  it('demonstrates that expect.soft works with regular assertions', () => {
    let executionContinued = false

    expect.soft({ foo: 'bar' }).toMatchObject({ foo: 'baz' })
    
    executionContinued = true
    expect(executionContinued).toBe(true)
  })

  it('demonstrates the bug: expect.soft does not work with toMatchSnapshot', () => {
    let executionContinued = false

    expect.soft({ time: new Date() }).toMatchSnapshot()
    
    executionContinued = true
    expect(executionContinued).toBe(true)
  })

  it('shows the problem with multiple snapshot assertions', () => {
    let counter = 0

    expect.soft({ timestamp: Date.now() }).toMatchSnapshot('dynamic-timestamp')
    counter++

    expect.soft({ random: Math.random() }).toMatchSnapshot('random-value')
    counter++

    expect.soft({ nested: { time: new Date().toISOString() } }).toMatchSnapshot('nested-time')
    counter++

    expect(counter).toBe(3)
  })

  it('mixed assertions: regular soft assertions vs snapshot soft assertions', () => {
    let stepsCompleted = []

    expect.soft({ foo: 'bar' }).toMatchObject({ foo: 'baz' })
    stepsCompleted.push('regular-assertion')

    expect.soft({ dynamic: new Date() }).toMatchSnapshot()
    stepsCompleted.push('snapshot-assertion')

    expect.soft([1, 2, 3]).toContain(4)
    stepsCompleted.push('another-regular-assertion')

    expect(stepsCompleted).toEqual([
      'regular-assertion',
      'snapshot-assertion', 
      'another-regular-assertion'
    ])
  })
})