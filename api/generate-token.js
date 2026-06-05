const jwt = require('jsonwebtoken')

module.exports = function handler(req, res) {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { name, email, role, apiKey } = req.body ?? {}

  // Validate API key
  if (!apiKey || apiKey !== process.env.API_SECRET) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  // Validate required fields
  if (!email || !name || !role) {
    return res.status(400).json({ error: 'Missing required fields: name, email, role' })
  }

  const token = jwt.sign(
    { name, email, role },
    process.env.JWT_SECRET,
    { expiresIn: '5m' }
  )

  return res.status(200).json({ token })
}
