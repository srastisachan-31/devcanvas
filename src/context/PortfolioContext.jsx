import { createContext, useContext, useReducer, useEffect } from 'react'

// ─── 1. THE DATA MODEL ───────────────────────────────────────────────────────
// This is the single source of truth for the entire app.
// Every section has: id, type, visible, data
// The "data" shape is different per section type — that's intentional.

const defaultPortfolio = {
  theme: {
    accent: '#1D9E75',   // our teal
    font: 'Inter',
    layout: 'classic'
  },
  sections: [
    {
      id: 'hero',
      type: 'hero',
      visible: true,
      data: {
        name: 'Your Name',
        tagline: 'Full-Stack Developer',
        bio: 'I build clean, user-focused products for the web.',
        location: 'New Delhi, India',
        avatar: ''
      }
    },
    {
      id: 'about',
      type: 'about',
      visible: true,
      data: {
        description: 'A passionate developer with experience in building modern web applications. I love clean code, great design, and solving real problems.',
        email: 'you@email.com',
        github: 'https://github.com/yourusername',
        linkedin: 'https://linkedin.com/in/yourusername',
        website: ''
      }
    },
    {
      id: 'skills',
      type: 'skills',
      visible: true,
      data: {
        skills: ['React', 'JavaScript', 'Node.js', 'CSS', 'Git']
      }
    },
    {
      id: 'projects',
      type: 'projects',
      visible: true,
      data: {
        projects: [
          {
            id: 'p1',
            title: 'My Awesome Project',
            description: 'A full-stack web app that solves a real-world problem.',
            tech: ['React', 'Node.js', 'MongoDB'],
            github: '',
            live: ''
          }
        ]
      }
    },
    {
      id: 'contact',
      type: 'contact',
      visible: true,
      data: {
        heading: "Let's work together",
        subtext: 'I am open to freelance projects and full-time opportunities.',
        email: 'you@email.com'
      }
    }
  ]
}

// ─── 2. THE REDUCER ──────────────────────────────────────────────────────────
// A reducer is just a function: (currentState, action) => newState
// It's the ONLY place state is allowed to change.
// This makes bugs easy to trace — every change has a named action.

function portfolioReducer(state, action) {
  switch (action.type) {

    // Update a section's data fields
    // payload: { id: 'hero', data: { name: 'Jane' } }
    case 'UPDATE_SECTION': {
      return {
        ...state,
        sections: state.sections.map(section =>
          section.id === action.payload.id
            ? { ...section, data: { ...section.data, ...action.payload.data } }
            : section
        )
      }
    }

    // Toggle a section's visibility (show/hide in preview)
    // payload: { id: 'about' }
    case 'TOGGLE_SECTION': {
      return {
        ...state,
        sections: state.sections.map(section =>
          section.id === action.payload.id
            ? { ...section, visible: !section.visible }
            : section
        )
      }
    }

    // Reorder sections after drag and drop
    // payload: { sourceIndex: 0, destinationIndex: 2 }
    case 'REORDER_SECTIONS': {
      const sections = [...state.sections]
      const [removed] = sections.splice(action.payload.sourceIndex, 1)
      sections.splice(action.payload.destinationIndex, 0, removed)
      return { ...state, sections }
    }

    // Update theme settings
    // payload: { accent: '#ff0000' }
    case 'UPDATE_THEME': {
      return {
        ...state,
        theme: { ...state.theme, ...action.payload }
      }
    }

    // Add a new project inside the projects section
    case 'ADD_PROJECT': {
      return {
        ...state,
        sections: state.sections.map(section =>
          section.type === 'projects'
            ? {
                ...section,
                data: {
                  projects: [
                    ...section.data.projects,
                    {
                      id: 'p' + Date.now(),
                      title: 'New Project',
                      description: 'Describe your project here.',
                      tech: [],
                      github: '',
                      live: ''
                    }
                  ]
                }
              }
            : section
        )
      }
    }

    // Update one specific project inside the projects section
    // payload: { projectId: 'p1', data: { title: 'New title' } }
    case 'UPDATE_PROJECT': {
      return {
        ...state,
        sections: state.sections.map(section =>
          section.type === 'projects'
            ? {
                ...section,
                data: {
                  projects: section.data.projects.map(p =>
                    p.id === action.payload.projectId
                      ? { ...p, ...action.payload.data }
                      : p
                  )
                }
              }
            : section
        )
      }
    }

    // Delete a project
    // payload: { projectId: 'p1' }
    case 'DELETE_PROJECT': {
      return {
        ...state,
        sections: state.sections.map(section =>
          section.type === 'projects'
            ? {
                ...section,
                data: {
                  projects: section.data.projects.filter(
                    p => p.id !== action.payload.projectId
                  )
                }
              }
            : section
        )
      }
    }

    // Reset everything back to defaults
    case 'RESET':
      return defaultPortfolio

    default:
      return state
  }
}

// ─── 3. THE CONTEXT ──────────────────────────────────────────────────────────
// Context is React's built-in way to share data across the tree
// without passing props manually at every level.

const PortfolioContext = createContext(null)

// ─── 4. THE PROVIDER ─────────────────────────────────────────────────────────
// This wraps your entire app and makes state available everywhere.
// Any component that calls usePortfolio() gets access to state + dispatch.

export function PortfolioProvider({ children }) {
  // Try to load saved state from localStorage, fall back to defaults
  const saved = localStorage.getItem('devcanvas_portfolio')
  const initial = saved ? JSON.parse(saved) : defaultPortfolio

  const [state, dispatch] = useReducer(portfolioReducer, initial)

  // Auto-save to localStorage whenever state changes
  // The empty dep array means this effect runs after every render
  // but the save only triggers when 'state' actually changes
  useEffect(() => {
    localStorage.setItem('devcanvas_portfolio', JSON.stringify(state))
  }, [state])

  // ── Convenience action creators ────────────────────────────────────────────
  // Instead of calling dispatch({ type: 'UPDATE_SECTION', payload: {...} })
  // everywhere, we expose clean functions. This is much easier to use in
  // editor components.

  const updateSection = (id, data) =>
    dispatch({ type: 'UPDATE_SECTION', payload: { id, data } })

  const toggleSection = (id) =>
    dispatch({ type: 'TOGGLE_SECTION', payload: { id } })

  const reorderSections = (sourceIndex, destinationIndex) =>
    dispatch({ type: 'REORDER_SECTIONS', payload: { sourceIndex, destinationIndex } })

  const updateTheme = (themeData) =>
    dispatch({ type: 'UPDATE_THEME', payload: themeData })

  const addProject = () =>
    dispatch({ type: 'ADD_PROJECT' })

  const updateProject = (projectId, data) =>
    dispatch({ type: 'UPDATE_PROJECT', payload: { projectId, data } })

  const deleteProject = (projectId) =>
    dispatch({ type: 'DELETE_PROJECT', payload: { projectId } })

  const resetPortfolio = () =>
    dispatch({ type: 'RESET' })

  return (
    <PortfolioContext.Provider value={{
      portfolio: state,
      updateSection,
      toggleSection,
      reorderSections,
      updateTheme,
      addProject,
      updateProject,
      deleteProject,
      resetPortfolio
    }}>
      {children}
    </PortfolioContext.Provider>
  )
}

// ─── 5. THE CUSTOM HOOK ───────────────────────────────────────────────────────
// Instead of importing useContext(PortfolioContext) in every file,
// we expose one clean hook. Also gives a helpful error if used wrong.

export function usePortfolio() {
  const context = useContext(PortfolioContext)
  if (!context) {
    throw new Error('usePortfolio must be used inside <PortfolioProvider>')
  }
  return context
}