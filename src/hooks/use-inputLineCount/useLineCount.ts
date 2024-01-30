import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setNumberOfInputLine } from '../../store/common/keyboard/Keyboard.slice'

export function useLineCount(input: string) {
  const dispatch = useDispatch()
  const [lineCount, setLineCount] = useState(0)

  useEffect(() => {
    setLineCount(input.split('\n').length)
  }, [input])

  useEffect(() => {
    dispatch(setNumberOfInputLine(lineCount))
  }, [lineCount])

  return lineCount
}
