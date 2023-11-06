import React, { useRef } from 'react'

import { SafeAreaView } from 'react-native-safe-area-context'

import { TPrompt } from '../../fetchers/prompts.types'

import { TUserQuote } from '../../fetchers/user_quotes.types'

import { CategoryButtonGroup } from './CategoryButtonGroup'
import { PromptsHeader } from './PromptsHeader'
import { PromptsList } from './PromptsList'
import { dynamicCSS } from '../../utils/styleUtils'

type Props = {
  onClose: () => void
  onSuccess: (prompt: TPrompt) => void
  answers: TUserQuote[]
}

export const ListOfTitle: React.FC<Props> = ({
  onClose,
  onSuccess,
  answers,
}) => {
  const categoryButtonGroupRef = useRef()

  const showHideCategory = (isEnabledAllView: boolean) => {
    if (isEnabledAllView) {
      categoryButtonGroupRef?.current?.hide()
    } else {
      categoryButtonGroupRef?.current?.show()
    }
  }

  return (
    <SafeAreaView style={dynamicCSS('flex', 1)}>
      <PromptsHeader showHideCategory={showHideCategory} onClose={onClose} />
      <CategoryButtonGroup ref={categoryButtonGroupRef} answers={answers} />
      <PromptsList onSuccess={onSuccess} />
    </SafeAreaView>
  )
}
