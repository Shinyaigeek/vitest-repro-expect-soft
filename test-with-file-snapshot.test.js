import { describe, it, expect } from 'vitest'

describe('expect.soft with file snapshots', () => {
  it('demonstrates that expect.soft works with regular assertions', () => {
    let executionContinued = false

    expect.soft({ foo: 'bar' }).toMatchObject({ foo: 'baz' })
    
    executionContinued = true
    expect(executionContinued).toBe(true)
  })

  it('tests expect.soft with toMatchFileSnapshot', () => {
    let executionContinued = false

    const dynamicContent = `
# Generated Content
Time: ${new Date().toISOString()}
Random: ${Math.random()}
Process ID: ${process.pid}
`

    expect.soft(dynamicContent).toMatchFileSnapshot('./snapshots/dynamic-content.txt')
    
    executionContinued = true
    expect(executionContinued).toBe(true)
  })

  it('multiple file snapshot assertions with expect.soft', () => {
    let counter = 0

    const jsonData = JSON.stringify({ 
      timestamp: Date.now(),
      random: Math.random() 
    }, null, 2)
    
    expect.soft(jsonData).toMatchFileSnapshot('./snapshots/data.json')
    counter++

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <title>Generated at ${new Date().toISOString()}</title>
</head>
<body>
  <p>Content generated at runtime</p>
</body>
</html>
`
    
    expect.soft(htmlContent).toMatchFileSnapshot('./snapshots/content.html')
    counter++

    const csvData = `name,value,timestamp
item1,${Math.random()},${Date.now()}
item2,${Math.random()},${Date.now()}
`
    
    expect.soft(csvData).toMatchFileSnapshot('./snapshots/data.csv')
    counter++

    expect(counter).toBe(3)
  })

  it('mixed file snapshots and regular snapshots with expect.soft', () => {
    let stepsCompleted = []

    expect.soft({ test: 'value' }).toMatchSnapshot('inline-snapshot')
    stepsCompleted.push('inline-snapshot')

    const fileContent = `Generated: ${new Date().toISOString()}`
    expect.soft(fileContent).toMatchFileSnapshot('./snapshots/mixed-test.txt')
    stepsCompleted.push('file-snapshot')

    expect.soft([1, 2, 3]).toContain(4)
    stepsCompleted.push('regular-assertion')

    expect(stepsCompleted).toEqual([
      'inline-snapshot',
      'file-snapshot',
      'regular-assertion'
    ])
  })
})