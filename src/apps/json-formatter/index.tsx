import { useState } from 'react'

export default function JsonFormatter() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState<string | null>(null)

  function transform(indent: number | undefined) {
    try {
      setOutput(JSON.stringify(JSON.parse(input), null, indent))
      setError(null)
    } catch (e) {
      setOutput('')
      setError((e as Error).message)
    }
  }

  const boxClass =
    'h-80 w-full rounded-lg border border-slate-300 bg-white p-3 font-mono text-sm dark:border-slate-700 dark:bg-slate-900'
  const buttonClass = 'rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-500'

  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">JSON formatter</h1>
      <div className="mb-3 flex gap-2">
        <button className={buttonClass} onClick={() => transform(2)}>Format</button>
        <button className={buttonClass} onClick={() => transform(undefined)}>Minify</button>
      </div>
      {error && <p className="mb-3 text-sm text-red-500">{error}</p>}
      <div className="grid gap-4 md:grid-cols-2">
        <textarea
          className={boxClass}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder='{"paste": "your JSON here"}'
          spellCheck={false}
        />
        <textarea className={boxClass} value={output} readOnly placeholder="Result" />
      </div>
    </div>
  )
}
