'use client'

import { useState } from 'react'
import { FileJson, Copy, Check, Trash2, Wand2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function JsonTool() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const formatJson = () => {
    try {
      if (!input.trim()) {
        setOutput('')
        setError('')
        return
      }
      const parsed = JSON.parse(input)
      setOutput(JSON.stringify(parsed, null, 2))
      setError('')
    } catch (err) {
      setError('Invalid JSON: ' + (err as Error).message)
      setOutput('')
    }
  }

  const minifyJson = () => {
    try {
      if (!input.trim()) return
      const parsed = JSON.parse(input)
      setOutput(JSON.stringify(parsed))
      setError('')
    } catch (err) {
      setError('Invalid JSON')
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const clearAll = () => {
    setInput('')
    setOutput('')
    setError('')
  }

  const handleInputChange = (value: string) => {
    setInput(value)
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <FileJson className="w-5 h-5 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">JSON Formatter</h1>
          </div>
          <p className="text-gray-600">Format, validate, and beautify your JSON data</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg">Input</CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={clearAll}>
                  <Trash2 className="w-4 h-4 mr-1" />
                  Clear
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder='Paste your JSON here... e.g. {"name": "John", "age": 30}'
                className="min-h-[400px] font-mono text-sm"
                value={input}
                onChange={(e) => handleInputChange(e.target.value)}
              />
              {error && (
                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                  <span className="font-semibold">Error:</span> {error}
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg">Output</CardTitle>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={copyToClipboard}
                  disabled={!output}
                >
                  {copied ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
                  {copied ? 'Copied!' : 'Copy'}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Textarea
                readOnly
                placeholder="Formatted JSON will appear here..."
                className="min-h-[400px] font-mono text-sm bg-gray-50"
                value={output}
              />
            </CardContent>
          </Card>
        </div>

        <div className="flex gap-3 mt-6 justify-center">
          <Button size="lg" onClick={formatJson} className="bg-blue-600 hover:bg-blue-700">
            <Wand2 className="w-4 h-4 mr-2" />
            Format / Beautify
          </Button>
          <Button size="lg" variant="outline" onClick={minifyJson}>
            Minify
          </Button>
        </div>

        <div className="mt-16 prose max-w-none text-gray-600">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About JSON Formatter</h2>
          <p className="mb-4">
            Our free online JSON formatter helps developers format, validate, and beautify JSON data instantly. 
            Whether you&apos;re debugging API responses or preparing configuration files, this tool makes your JSON 
            readable with proper indentation and syntax highlighting.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">Features:</h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>Instant JSON validation and error reporting</li>
            <li>Beautiful formatting with customizable indentation</li>
            <li>One-click minification for production use</li>
            <li>100% client-side processing - your data never leaves your browser</li>
            <li>Copy formatted output with one click</li>
          </ul>
        </div>
      </div>
    </main>
  )
}