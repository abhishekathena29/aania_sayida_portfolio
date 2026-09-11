import { useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import About from './components/About'
import Journey from './components/Journey'
import Work from './components/Work'
import SideProjects from './components/SideProjects'
import Awards from './components/Awards'
import Skills from './components/Skills'
import Extracurriculars from './components/Extracurriculars'
import DetailModal from './components/DetailModal'
import {
  projects,
  timelineItems,
  type ProjectItem,
  type TimelineItem,
} from './data'
import './App.css'

type ModalState =
  | { type: 'timeline'; index: number }
  | { type: 'project'; index: number }
  | null

export default function App() {
  const boardRef = useRef<HTMLDivElement>(null)
  const [modalState, setModalState] = useState<ModalState>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const updateScrollButtons = () => {
    if (!boardRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = boardRef.current
    setCanScrollLeft(scrollLeft > 10)
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
  }

  useEffect(() => {
    const board = boardRef.current
    if (!board) return

    updateScrollButtons()
    board.addEventListener('scroll', updateScrollButtons, { passive: true })
    window.addEventListener('resize', updateScrollButtons)

    return () => {
      board.removeEventListener('scroll', updateScrollButtons)
      window.removeEventListener('resize', updateScrollButtons)
    }
  }, [])

  const handleScroll = (dir: 1 | -1) => {
    if (!boardRef.current) return
    const cardWidth = 460 + 32 // card max-width + gap
    boardRef.current.scrollBy({ left: dir * cardWidth, behavior: 'smooth' })
  }

  // Modal item helpers
  const handleSelectTimeline = (item: TimelineItem) => {
    const idx = timelineItems.findIndex((t) => t.id === item.id)
    setModalState({ type: 'timeline', index: idx >= 0 ? idx : 0 })
  }

  const handleSelectProject = (proj: ProjectItem) => {
    const idx = projects.findIndex((p) => p.id === proj.id)
    setModalState({ type: 'project', index: idx >= 0 ? idx : 0 })
  }

  const handleCloseModal = () => {
    setModalState(null)
  }

  const handlePrevModal = () => {
    if (!modalState) return
    if (modalState.type === 'timeline') {
      if (modalState.index > 0) {
        setModalState({ type: 'timeline', index: modalState.index - 1 })
      }
    } else if (modalState.type === 'project') {
      if (modalState.index > 0) {
        setModalState({ type: 'project', index: modalState.index - 1 })
      }
    }
  }

  const handleNextModal = () => {
    if (!modalState) return
    if (modalState.type === 'timeline') {
      if (modalState.index < timelineItems.length - 1) {
        setModalState({ type: 'timeline', index: modalState.index + 1 })
      }
    } else if (modalState.type === 'project') {
      if (modalState.index < projects.length - 1) {
        setModalState({ type: 'project', index: modalState.index + 1 })
      }
    }
  }

  const currentActiveItem = modalState
    ? modalState.type === 'timeline'
      ? {
          type: 'timeline' as const,
          data: timelineItems[modalState.index] || timelineItems[0],
        }
      : {
          type: 'project' as const,
          data: projects[modalState.index] || projects[0],
        }
    : null

  const hasPrev = modalState ? modalState.index > 0 : false
  const hasNext = modalState
    ? modalState.type === 'timeline'
      ? modalState.index < timelineItems.length - 1
      : modalState.index < projects.length - 1
    : false

  return (
    <div className="page-wrapper">
      <Header
        onScroll={handleScroll}
        canScrollLeft={canScrollLeft}
        canScrollRight={canScrollRight}
      />

      <main className="main-board-container">
        <div className="board-scroll-track no-scrollbar" ref={boardRef}>
          <About />
          <Journey onSelectItem={handleSelectTimeline} />
          <Work onSelectProject={handleSelectProject} />
          <SideProjects />
          <Awards />
          <Skills />
          <Extracurriculars />
        </div>
      </main>

      <DetailModal
        item={currentActiveItem}
        onClose={handleCloseModal}
        onPrev={handlePrevModal}
        onNext={handleNextModal}
        hasPrev={hasPrev}
        hasNext={hasNext}
      />
    </div>
  )
}
