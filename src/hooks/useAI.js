import { useState } from 'react'

// Yeh hook ek function return karta hai jo Anthropic API call karta hai
// loading state aur error bhi manage karta hai

export function useAI() {
  const [loading, setLoading] = useState(false)

  const generate = async (prompt) => {
    setLoading(true)
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 300,
          messages: [{ role: 'user', content: prompt }],
        }),
      })

      const data = await response.json()
      const text = data.content?.[0]?.text || ''
      return text.trim()
    } catch (err) {
      console.error('AI error:', err)
      return ''
    } finally {
      setLoading(false)
    }
  }

  return { generate, loading }
}