import React from 'react'
import { useHttp } from '../../hooks/use-http/use-http'
import { createGenericContext } from '../../utils/create-generic-context'
import { PromptContextType, PromptProviderProps } from './Prompt.types'
import promptService from '../../api/prompt'
import { Prompt } from '../../models/prompt.model'

const [usePromptContext, PromptContextProvider] =
  createGenericContext<PromptContextType>()

const PromptProvider = ({ children }: PromptProviderProps) => {
  const [getPrompts, { loading: promptsLoading, data: prompts }] = useHttp<
    Prompt[],
    void
  >(promptService.getPrompts)

  return (
    <PromptContextProvider
      value={{
        prompts: prompts || [],
        promptsLoading,
        getPrompts,
      }}>
      {children}
    </PromptContextProvider>
  )
}

export { usePromptContext, PromptProvider }
