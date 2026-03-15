import Link from 'next/link'
import { 
  FileJson, 
  Lock, 
  ArrowRightLeft, 
  Link as LinkIcon,
  Code,
  Zap
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

const tools = [
  {
    name: 'JSON Formatter',
    description: 'Format, validate, and beautify JSON data instantly',
    icon: FileJson,
    href: '/tools/json',
    color: 'text-blue-500',
    bg: 'bg-blue-50'
  },
  {
    name: 'JWT Decoder',
    description: 'Decode and inspect JWT tokens payload',
    icon: Lock,
    href: '/tools/jwt',
    color: 'text-green-500',
    bg: 'bg-green-50'
  },
  {
    name: 'Base64 Converter',
    description: 'Encode and decode Base64 strings',
    icon: ArrowRightLeft,
    href: '/tools/base64',
    color: 'text-purple-500',
    bg: 'bg-purple-50'
  },
  {
    name: 'URL Encoder',
    description: 'Encode and decode URL parameters',
    icon: LinkIcon,
    href: '/tools/url',
    color: 'text-orange-500',
    bg: 'bg-orange-50'
  }
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero */}
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
          <Zap className="w-4 h-4" />
          <span>100% Free • No Login Required • No Ads</span>
        </div>
        
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Developer Tools That Just <span className="text-blue-600">Work</span>
        </h1>
        
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
          Essential utilities for developers. Format JSON, decode JWT, convert Base64, and more. 
          Fast, secure, and runs entirely in your browser.
        </p>

        <div className="flex gap-4 justify-center">
          <Link 
            href="#tools"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            <Code className="w-5 h-5" />
            Start Using Tools
          </Link>
        </div>
      </div>

      {/* Tools Grid */}
      <div id="tools" className="container mx-auto px-4 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool) => (
            <Link key={tool.name} href={tool.href}>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-200">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg ${tool.bg} flex items-center justify-center mb-4`}>
                    <tool.icon className={`w-6 h-6 ${tool.color}`} />
                  </div>
                  <CardTitle className="text-lg">{tool.name}</CardTitle>
                  <CardDescription>{tool.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t py-8 text-center text-gray-500 text-sm">
        <p>© 2024 DevUtils Pro. Built with Next.js & ❤️</p>
        <p className="mt-2">
          <a href="#" className="text-blue-600 hover:underline">Pro Version Coming Soon</a>
        </p>
      </footer>
    </main>
  )
}