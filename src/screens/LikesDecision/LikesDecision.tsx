import React, { useEffect, useState, useRef } from 'react'
import { Animated, Easing, LayoutChangeEvent, View } from 'react-native'

import { translate } from '../../i18n'
import { TLikesDecision } from './LikesDecision.props'

import { styles } from './LikesDecision.styles'
import { SendSuperLikesAnimation } from './SendSuperLikesAnimation'

import { Photo } from '../../components/ProfilePhoto/Photo'
import { Quote } from './component/Quote'
import { AnimateToCenter } from '../../components/Animate/AnimateToCenter/AnimateToCenter'
import { Action } from './component/Action'
import { TextBox } from './component/TextBox'
import { useNavigation } from '@react-navigation/native'
import { ActionSheetInDiscover } from '../../components/ActionSheet/ActionSheetInDiscover'
import { TitleBar } from './component/TitleBar'
import { ampli } from '../../ampli'

export const LikesDecision: React.FC<TLikesDecision> = ({
  type,
  id,
  friend,
  remainingSuperLikes,
  cancel,
  sendLike,
  setShowTab,
  mutateUpsertGrade,
  from,
  mutateReportOrUnmatchGrade,
  reportReasonData,
}) => {
  let mainViewToCenter: Animated.Value

  const [isSendLikeAnimationVisible, setSendLikeAnimation] =
    useState<boolean>(false)
  const [inputText, setInputText] = useState<string>('')

  const navigation = useNavigation()
  if (!id) {
    return null
  }

  const [bottomMargin, setBottomMargin] = useState<number>(0)

  const [quoteHeight, setQuoteViewHeight] = useState<number>()

  const actionSheet = useRef()

  const sendSuperLike = () => {
    if (remainingSuperLikes <= 0) {
      navigation.navigate('REFER')
      return
    }
    if (type == 'image') {
      mutateUpsertGrade({
        recipient_user_id: friend.id,
        liked: true,
        image_id: id,
        source: from,
        comment: inputText,
        super_like: true,
      })
    } else {
      mutateUpsertGrade({
        recipient_user_id: friend.id,
        liked: true,
        quote_id: id,
        source: from,
        comment: inputText,
        super_like: true,
      })
    }

    setSendLikeAnimation(true)
    setTimeout(() => {
      setSendLikeAnimation(false)
      Animated.timing(mainViewToCenter, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
        easing: Easing.linear,
      }).start(cancel)
    }, 2200)
  }

  const close = () => {
    if (!mainViewToCenter) {
      return
    }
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
  const [containerHeight, setContainerHeight] = useState<number | null>(null)
  return (
    <>
      <AnimateToCenter
        quoteHeight={quoteHeight}
        style={[styles.container, { bottom: bottomMargin }]}
        type={type}
        containerHeight={containerHeight}
        setViewToCenter={(v) => (mainViewToCenter = v)}>
        <View
          onLayout={(e: LayoutChangeEvent) =>
            setContainerHeight(
              e.nativeEvent.layout.height &&
                Math.round(e.nativeEvent.layout.height)
            )
          }>
          <TitleBar
            friend={friend}
            openActionSheet={openActionSheet}
            hasStar={false}
          />
          {type == 'image' ? (
            <Photo friend={friend} id={id} />
          ) : (
            <Quote
              setQuoteViewHeight={setQuoteViewHeight}
              friend={friend}
              id={id}
            />
          )}
          <TextBox
            inputText={inputText}
            setInputText={setInputText}
            setBottomMargin={setBottomMargin}
            type="comment"
          />
          <Action
            sendSuperLike={sendSuperLike}
            remainingSuperLikes={remainingSuperLikes}
            close={close}
            cancelText={translate('common.cancel')}
            hasSuperLikeFunc={true}
            likesText={`${translate('likesDecision.send_like')}`}
            sendLike={() => {
              sendLike()
              ampli.clickSendLike()
              if (type == 'image') {
                mutateUpsertGrade({
                  recipient_user_id: friend.id,
                  liked: true,
                  image_id: id,
                  source: from,
                  comment: inputText,
                })
              } else {
                mutateUpsertGrade({
                  recipient_user_id: friend.id,
                  liked: true,
                  quote_id: id,
                  source: from,
                  comment: inputText,
                })
              }
            }}
          />
        </View>
      </AnimateToCenter>
      {isSendLikeAnimationVisible && (
        <SendSuperLikesAnimation
          stopAnimation={() => setSendLikeAnimation(false)}
        />
      )}
      <ActionSheetInDiscover
        closeModal={() => close()}
        recommendedUser={friend}
        actionSheet={actionSheet}
        mutateReportOrUnmatchGrade={mutateReportOrUnmatchGrade}
        reportReasonData={reportReasonData}
        options={['Report post', 'Report Post and Block User', 'Cancel']}
        actionTitle={translate('discover.wouldLikeToReportPost')}
      />
    </>
  )
}
