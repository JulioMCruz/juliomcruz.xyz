import type { VercelRequest, VercelResponse } from '@vercel/node'

// Messages go straight to this address. The endpoint stays only to say so.
const EMAIL = 'julio.cruz@eb-ms.net'

export default function handler(req: VercelRequest, res: VercelResponse): void {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }
  res.setHeader('Cache-Control', 'no-store')
  res.status(410).json({ error: `Please write to ${EMAIL}`, email: EMAIL })
}
