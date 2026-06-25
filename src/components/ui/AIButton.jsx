import { useAI } from '../../hooks/useAI'

// Props:
//   prompt   → AI ko kya likhna hai (context deta hai)
//   onResult → generated text ke saath callback
//   small    → optional, smaller button style ke liye

export default function AIButton({ prompt, onResult, small }) {
  const { generate, loading } = useAI()

  const handleClick = async () => {
    const result = await generate(prompt)
    if (result) onResult(result)
  }

  return (
    <button
      style={{
        ...styles.btn,
        ...(small ? styles.small : {}),
        opacity: loading ? 0.7 : 1,
      }}
      onClick={handleClick}
      disabled={loading}
      title="Generate with AI"
    >
      {loading ? '...' : '✦ AI'}
    </button>
  )
}

const styles = {
  btn: {
    background: 'linear-gradient(135deg, #1D9E75, #0F6E56)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    padding: '6px 12px',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    letterSpacing: '0.3px',
    whiteSpace: 'nowrap',
    transition: 'opacity 0.2s',
  },
  small: {
    padding: '4px 8px',
    fontSize: '11px',
  },
}