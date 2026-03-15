'use client'

import { useState } from 'react'
import { Lock, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface JwtDecoded {
  header: Record<string, unknown>
  payload: Record<string, unknown>
  signature: string
}

export default function JwtTool() {
  const [token, setToken] = useState('')
  const [decoded, setDecoded] = useState<JwtDecoded | null>(null)
  const [error, setError] = useState('')

  const decodeJwt = () => {
    try {
      if (!token.trim()) {
        setDecoded(null)
        setError('')
        return
      }

      const parts = token.split('.')
      if (parts.length !== 3) {
        throw new Error('Invalid JWT format. Expected 3 parts separated by dots.')
      }

      const header = JSON.parse(atob(parts[0])) as Record<string, unknown>
      const payload = JSON.parse(atob(parts[1])) as Record<string, unknown>
      const signature = parts[2]

      setDecoded({ header, payload, signature })
      setError('')
    } catch (err) {
      setError('Invalid JWT: ' + (err as Error).message)
      setDecoded(null)
    }
  }

  const copyToClipboard = (data: Record<string, unknown>) => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2))
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <Lock className="w-5 h-5 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">JWT Decoder</h1>
          </div>
          <p className="text-gray-600">Decode and inspect JSON Web Token payload</p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Enter JWT Token</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Paste your JWT token here (eyJhbGciOiJIUzI1NiIs...)"
              className="min-h-[100px] font-mono text-sm"
              value={token}
              onChange={(e) => setToken(e.target.value)}
            />
            <Button onClick={decodeJwt} className="mt-4 w-full bg-green-600 hover:bg-green-700">
              Decode Token
            </Button>
            {error && <p className="mt-2 text-red-600 text-sm">{error}</p>}
          </CardContent>
        </Card>

        {decoded && (
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Header (Algorithm)</CardTitle>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => copyToClipboard(decoded.header)}
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <pre className="bg-gray-100 p-4 rounded-lg overflow-auto text-sm font-mono">
                  {JSON.stringify(decoded.header, null, 2)}
                </pre>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Payload (Data)</CardTitle>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => copyToClipboard(decoded.payload)}
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <pre className="bg-gray-100 p-4 rounded-lg overflow-auto text-sm font-mono">
                  {JSON.stringify(decoded.payload, null, 2)}
                </pre>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg">Signature</CardTitle>
              </CardHeader>
              <CardContent>
                <code className="bg-gray-100 p-4 rounded-lg block overflow-auto text-sm font-mono break-all">
                  {decoded.signature}
                </code>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </main>
  )
}