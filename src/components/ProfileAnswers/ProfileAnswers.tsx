import React, { useEffect } from 'react'
import { useState } from 'react'
import {
  ProfileAnswersProps,
  ProfileAnswersQuote,
} from './ProfileAnswers.props'
import Text from '../../components/Text'
import { SafeAreaView } from 'react-native'
import { Prompt } from '../../models/prompt.model'
import { useMemo } from 'react'
import ProfileAnswersModal from './ProfileAnswersModal'
import ProfileAnswer from './ProfileAnswer'

const emptyUserQuote = (orderIndex: number): ProfileAnswersQuote => ({
  order_index: orderIndex,
  quote: '',
  prompt: null,
  remote: false,
})

const ProfileAnswers = ({
  showRequired = true,
  initialQuotes = [],
  onUserQuotesChange,
  quotesQuantity = 3,
  onDisabled,
}: ProfileAnswersProps) => {
  const quotesToRender = useMemo(
    () => [...Array(quotesQuantity).keys()].map(emptyUserQuote),
    [quotesQuantity]
  )
  const [showModal, setShowModal] = useState<boolean>(false)
  const [currentOrderIndex, setCurrentOrderIndex] = useState<number | null>(
    null
  )
  const [userQuotes, setUserQuotes] = useState<ProfileAnswersQuote[]>([])
  const [mode, setMode] = useState<'prompt' | 'answer'>('prompt')

  useEffect(() => {
    const existingQuotes = initialQuotes.map((quote) => ({
      prompt: quote.prompt,
      order_index: quote.order_index,
      quote: quote.quote,
      remote: true,
    }))
    if (userQuotes.length === 0) {
      setUserQuotes(
        existingQuotes.length < quotesToRender.length
          ? [
              ...existingQuotes,
              ...quotesToRender.slice(
                existingQuotes.length,
                quotesToRender.length
              ),
            ]
          : existingQuotes
      )
    }
  }, [initialQuotes, userQuotes])

  useEffect(() => {
    if (onDisabled && userQuotes) {
      const nonQuotes: ProfileAnswersQuote[] = []
      userQuotes.map((quote) => {
        if (!quote.prompt) nonQuotes.push(quote)
      })
      if (nonQuotes.length > 0) {
        onDisabled(true)
      } else {
        onDisabled(false)
      }
    }
  }, [onDisabled, userQuotes])

  const handleAddAnswer = (orderIndex: number) => {
    setShowModal(true)
    setCurrentOrderIndex(orderIndex)
  }

  const handleRemoveAnswer = (orderIndex: number) => {
    const quotes = [...userQuotes]
    const newQuotes = quotes.filter((quote) => {
      if (quote.order_index !== orderIndex) {
        return quote
      }
    })
    if (onUserQuotesChange && newQuotes) {
      onUserQuotesChange(
        newQuotes
          .filter(
            (userQuote) =>
              userQuote.quote !== '' && userQuote.prompt && !userQuote.remote
          )
          .map((userQuote) => ({
            prompt_id: userQuote.prompt ? userQuote.prompt.id : '',
            quote: userQuote.quote,
            order_index: userQuote.order_index,
          }))
      )
    }
    setUserQuotes(
      userQuotes.map((answer) =>
        answer.order_index === orderIndex ? emptyUserQuote(orderIndex) : answer
      )
    )
  }

  const handleSelectPrompt = (prompt: Prompt) => {
    if (currentOrderIndex !== null) {
      const answer = { ...userQuotes[currentOrderIndex], prompt }
      setUserQuotes(
        userQuotes.map((value) =>
          value.order_index === currentOrderIndex ? answer : value
        )
      )
    }
  }

  const handleAnswerTextChange = (text: string) => {
    if (currentOrderIndex !== null) {
      const answer = { ...userQuotes[currentOrderIndex], quote: text }
      setUserQuotes(
        userQuotes.map((value) =>
          value.order_index === currentOrderIndex ? answer : value
        )
      )
    }
  }

  const handleDone = () => {
    setShowModal(false)
    if (onUserQuotesChange) {
      onUserQuotesChange(
        userQuotes
          .filter(
            (userQuote) =>
              userQuote.quote !== '' && userQuote.prompt && !userQuote.remote
          )
          .map((userQuote) => ({
            prompt_id: userQuote.prompt ? userQuote.prompt.id : '',
            quote: userQuote.quote,
            order_index: userQuote.order_index,
          }))
      )
    }
  }

  const handleCloseModal = () => {
    if (currentOrderIndex !== null) handleRemoveAnswer(currentOrderIndex)
    setShowModal(false)
  }

  return (
    <SafeAreaView>
      {userQuotes.map((userQuote, i) => (
        <ProfileAnswer
          key={i}
          onAddAnswer={handleAddAnswer}
          onRemoveAnswer={handleRemoveAnswer}
          quote={userQuote}
          mode={mode}
          setMode={setMode}
          setShowModal={setShowModal}
        />
      ))}
      {showRequired && (
        <Text
          color="paragraph"
          style={{
            marginLeft: 5,
          }}>{`${quotesQuantity} required`}</Text>
      )}
      <ProfileAnswersModal
        onAnswerTextChange={handleAnswerTextChange}
        mode={mode}
        setMode={setMode}
        onDone={handleDone}
        onClose={handleCloseModal}
        onSeletPrompt={handleSelectPrompt}
        visible={showModal}
        currentAnswer={
          currentOrderIndex !== null ? userQuotes[currentOrderIndex] : null
        }
      />
    </SafeAreaView>
  )
}

export default ProfileAnswers
