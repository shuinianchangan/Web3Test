import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method Not Allowed' })
    return
  }

  const { baseUrl, projectId, auth } = req.query

  if (typeof baseUrl !== 'string' || typeof projectId !== 'string' || typeof auth !== 'string') {
    res.status(400).json({ error: 'Missing required query params: baseUrl, projectId, auth' })
    return
  }

  const url = `${baseUrl.replace(/\/$/, '')}/openapi/v1/project/${encodeURIComponent(projectId)}/lib/documents`

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: { 'X-MG-Authentication': auth },
    })

    const contentType = response.headers.get('content-type') || ''
    if (contentType.includes('application/json')) {
      const data = await response.json()
      res.status(response.status).json(data)
      return
    }

    const text = await response.text()
    res.status(response.status).send(text)
  } catch (e: any) {
    res.status(500).json({ error: e?.message || 'Request failed' })
  }
}