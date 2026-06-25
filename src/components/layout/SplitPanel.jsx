import { useState, useCallback, useRef } from 'react'

// SplitPanel renders two panels side by side.
// The divider between them can be dragged to resize.
// 
// Props:
//   left  → JSX for the left panel (editor)
//   right → JSX for the right panel (preview)

export default function SplitPanel({ left, right }) {
  // leftWidth is the percentage of total width the left panel takes
  // We start at 38% — enough room for the editor, leaves space for preview
  const [leftWidth, setLeftWidth] = useState(38)

  // useRef to track drag state without causing re-renders
  // Re-renders during drag would feel janky
  const isDragging = useRef(false)
  const containerRef = useRef(null)

  // ── Drag logic ─────────────────────────────────────────────────────────────
  // When mouse moves, we calculate new percentage based on cursor position
  // useCallback prevents recreating this function on every render
  const onMouseMove = useCallback((e) => {
    if (!isDragging.current) return
    const container = containerRef.current
    if (!container) return

    const rect = container.getBoundingClientRect()
    const newLeftWidth = ((e.clientX - rect.left) / rect.width) * 100

    // Clamp between 25% and 65% so panels don't get too small
    const clamped = Math.min(65, Math.max(25, newLeftWidth))
    setLeftWidth(clamped)
  }, [])

  const onMouseUp = useCallback(() => {
    isDragging.current = false
    document.body.style.cursor = 'default'
    document.body.style.userSelect = 'auto'
    window.removeEventListener('mousemove', onMouseMove)
    window.removeEventListener('mouseup', onMouseUp)
  }, [onMouseMove])

  const onDividerMouseDown = useCallback(() => {
    isDragging.current = true
    // Prevent text selection while dragging
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
  }, [onMouseMove, onMouseUp])

  return (
    <div ref={containerRef} style={styles.container}>

      {/* ── Left panel (Editor) ── */}
      <div style={{ ...styles.panel, width: `${leftWidth}%` }}>
        <div style={styles.panelLabel}>Editor</div>
        <div style={styles.panelContent}>
          {left}
        </div>
      </div>

      {/* ── Draggable divider ── */}
      <div
        style={styles.divider}
        onMouseDown={onDividerMouseDown}
        title="Drag to resize"
      >
        {/* Three dots as a visual handle */}
        <div style={styles.handle}>
          <span style={styles.dot} />
          <span style={styles.dot} />
          <span style={styles.dot} />
        </div>
      </div>

      {/* ── Right panel (Preview) ── */}
      {/* flex: 1 makes it take all remaining space automatically */}
      <div style={{ ...styles.panel, flex: 1 }}>
        <div style={styles.panelLabel}>Live Preview</div>
        <div style={styles.panelContent}>
          {right}
        </div>
      </div>

    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    flex: 1,               // take all vertical space below TopBar
    overflow: 'hidden',    // prevent panels from bleeding out
    background: '#F1EFE8',
  },
  panel: {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    background: '#ffffff',
  },
  panelLabel: {
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    padding: '0 16px',
    fontSize: '11px',
    fontWeight: '600',
    letterSpacing: '0.6px',
    textTransform: 'uppercase',
    color: '#888780',
    borderBottom: '1px solid #E2E8E4',
    flexShrink: 0,
    background: '#FAFAF8',
  },
  panelContent: {
    flex: 1,
    overflow: 'auto',     // each panel scrolls independently
  },
  divider: {
    width: '6px',
    background: '#E2E8E4',
    cursor: 'col-resize',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'background 0.15s',
  },
  handle: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
  },
  dot: {
    display: 'block',
    width: '3px',
    height: '3px',
    borderRadius: '50%',
    background: '#B4B2A9',
  },
}