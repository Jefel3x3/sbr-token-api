const jwt = require('jsonwebtoken')

module.exports = function handler(req, res) {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { token } = req.body ?? {}

  if (!token) return res.status(400).json({ ok: false, error: 'Token is required' })

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    return res.status(200).json({
      ok: true,
      user: {
        name:  decoded.name,
        email: decoded.email,
        role:  decoded.role,
      }
    })
  } catch (err) {
    return res.status(401).json({
      ok:    false,
      error: err.name === 'TokenExpiredError' ? 'Token has expired' : 'Invalid token'
    })
  }
}
