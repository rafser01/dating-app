import React, { useEffect, useState, useRef } from 'react'
import { Animated, Easing } from 'react-native'
import { useSelector } from 'react-redux'
import { AnimateToCenter } from '../../components/Animate/AnimateToCenter/AnimateToCenter'
import { RecommendedUser } from '../../fetchers/users.types'
import { translate } from '../../i18n'
import { RootState } from '../../store'
import { Action } from './component/Action'
import { Photo } from '../../components/ProfilePhoto/Photo'
import { Quote } from './component/Quote'
import { TextBox } from './component/TextBox'
import { TLikesDecision } from './LikesDecision.props'
import { styles } from './LikesDecision.styles'
import { ActionSheetInDiscover } from '../../components/ActionSheet/ActionSheetInDiscover'
import { TitleBar } from './component/TitleBar'

export const LikesReceive: React.FC<TLikesDecision> = ({
  friend,
  id,
  type,
  cancel,
  sendLike,
  setShowTab,
  mutateUpsertGrade,
  from,
  mutateReportOrUnmatchGrade,
  reportReasonData,
}) => {
  let mainViewToCenter: Animated.Value

  const [bottomMargin, setBottomMargin] = useState<number>(0)
  const [quoteHeight, setQuoteViewHeight] = useState<number>()
  const [inputText, setInputText] = useState<string>('')
  const { user } = useSelector((state: RootState) => state.auth)
  const actionSheet = useRef()
  const close = () => {
    Animated.timing(mainViewToCenter, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
      easing: Easing.ease,
    }).start(cancel)
  }
  useEffect(() => {
    if (type == 'quote' && bottomMargin != 0) {
      setBottomMargin(20)
    }
  }, [bottomMargin])
  useEffect(() => {
    setShowTab(false)
  }, [])

  const openActionSheet = () => {
    if (!friend) {
      return
    }
    actionSheet.current.show()
  }
  return (
    <AnimateToCenter
      quoteHeight={quoteHeight}
      type={type}
      setViewToCenter={(v) => (mainViewToCenter = v)}
      style={[styles.container, { bottom: bottomMargin }]}>
      <TitleBar
        hasStar={friend?.super_like}
        friend={friend}
        openActionSheet={openActionSheet}
      />
      {type == 'image' ? (
        <Photo
          comment={
            friend?.comment
              ? friend.comment
              : friend?.super_like
              ? translate('likesDecision.sent_You_A_superlike')
              : translate('likesDecision.liked_your_photo')
          }
          isSuperLike={friend?.super_like}
          friend={user as RecommendedUser}
          id={
            (friend?.liked_image_id as string) ||
            (user?.images?.length && (user?.images[0].id as string))
          }
        />
      ) : (
        <Quote
          setQuoteViewHeight={setQuoteViewHeight}
          friend={user as RecommendedUser}
          id={friend.liked_quote_id as string}
        />
      )}
      <TextBox
        inputText={inputText}
        setInputText={setInputText}
        setBottomMargin={setBottomMargin}
        type="message"
      />
      <Action
        isSuperLike={friend?.super_like}
        close={close}
        cancelText={translate('common.cancel')}
        hasSuperLikeFunc={false}
        likesText={`${translate('likesDecision.matchWith')} ${
          friend.first_name
        }`}
        sendLike={() => {
          sendLike()
          const trimmedMessage =
            inputText && inputText.trim() ? inputText.trim() : null
          if (type == 'image') {
            mutateUpsertGrade({
              recipient_user_id: friend.id,
              liked: true,
              image_id: id,
              source: from,
              message: trimmedMessage,
            })
          } else {
            mutateUpsertGrade({
              recipient_user_id: friend.id,
              liked: true,
              quote_id: id,
              source: from,
              message: trimmedMessage,
            })
          }
        }}
      />
      <ActionSheetInDiscover
        closeModal={() => close()}
        recommendedUser={friend}
        actionSheet={actionSheet}
        mutateReportOrUnmatchGrade={mutateReportOrUnmatchGrade}
        reportReasonData={reportReasonData}
      />
    </AnimateToCenter>
  )
}
