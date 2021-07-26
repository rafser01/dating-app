import { ReactNode } from 'react'
import { Prompt } from '../../models/prompt.model'

export type PromptContextType = {
  prompts: Prompt[]
  promptsLoading: boolean
  getPrompts: () => Promise<Prompt[]>
} 

export type PromptProviderProps = {
  children: ReactNode
}
