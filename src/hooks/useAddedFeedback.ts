import { useEffect, useRef, useState } from "react"

const FEEDBACK_DURATION_MS = 2000

export function useAddedFeedback() {
  const [justAdded, setJustAdded] = useState(false)
  const timeoutRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => {
      window.clearTimeout(timeoutRef.current)
    }
  }, [])

  function showAddedFeedback() {
    setJustAdded(true)
    window.clearTimeout(timeoutRef.current)
    timeoutRef.current = window.setTimeout(() => {
      setJustAdded(false)
    }, FEEDBACK_DURATION_MS)
  }

  return { justAdded, showAddedFeedback }
}
