import { createContext, useContext, useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import ProjectModal from '../components/ProjectModal'
import { EVOLUTION } from '../data/journey'

const ModalCtx = createContext({ openProject: () => {} })

export const useProjectModal = () => useContext(ModalCtx)

export function ModalProvider({ children }) {
  const [activeId, setActiveId] = useState(null)
  const openProject = useCallback((id) => setActiveId(id), [])
  const close = useCallback(() => setActiveId(null), [])

  const active = EVOLUTION.find(p => p.id === activeId) || null

  return (
    <ModalCtx.Provider value={{ openProject }}>
      {children}
      <AnimatePresence>
        {active && <ProjectModal key={active.id} project={active} onClose={close} />}
      </AnimatePresence>
    </ModalCtx.Provider>
  )
}
