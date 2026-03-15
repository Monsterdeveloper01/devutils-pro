'use client'

import { useState } from 'react'
import { ArrowRightLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function Base64Tool() {
  const [text, setText] = useState('')
  const [result, setResult] = useState('')

  const encode = () => {
    try {
      setResult(btoa(text))
    } catch (err) {
      setResult('Error: ' + (err as Error).message)
    }
  }

  const decode = () => {
    try {
      setResult(atob(text))
    } catch (err) {
      setResult('Error: Invalid Base64 string')
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <ArrowRightLeft className="w-5 h-5 text-purple-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Base64 Converter</h1>
          </div>
          <p className="text-gray-600">Encode and decode Base64 strings instantly</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Input Text</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Enter text to encode or Base64 to decode..."
              className="min-h-[150px] font-mono"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            
            <div className="flex gap-3">
              <Button onClick={encode} className="flex-1 bg-purple-600 hover:bg-purple-700">
                Encode to Base64
              </Button>
              <Button onClick={decode} variant="outline" className="flex-1">
                Decode from Base64
              </Button>
            </div>

            {result && (
              <div className="mt-4">
                <label className="text-sm font-medium text-gray-700">Result:</label>
                <Textarea
                  readOnly
                  value={result}
                  className="mt-1 min-h-[100px] font-mono bg-gray-50"
                />
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}