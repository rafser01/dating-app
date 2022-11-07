import React, { useEffect, useState } from 'react'
import { Animated, Easing } from 'react-native'

import { translate } from '../../i18n'
import { TLikesDecision } from './LikesDecision.props'

import { styles } from './LikesDecision.styles'
import { SendSuperLikesAnimation } from './SendSuperLikesAnimation'
import { Title } from './component/Title'
import { Photo } from './component/Photo'
import { Quote } from './component/Quote'
import { AnimateToCenter } from '../../components/Animate/AnimateToCenter/AnimateToCenter'
import { Action } from './component/Action'
import { TextBox } from './component/TextBox'

export const LikesDecision: React.FC<TLikesDecision> = ({
  type,
  id,
  friend,
  remainingSuperLikes,
  cancel,
  onRegularLike,
  setShowTab,
}) => {
  let mainViewToCenter: Animated.Value

  const [isSendLikeAnimationVisible, setSendLikeAnimation] =
    useState<boolean>(false)

  if (!id) {
    return null
  }

  const [bottomMargin, setBottomMargin] = useState<number>(0)

  const [quoteHeight, setQuoteViewHeight] = useState<number>()
  const sendSuperLike = () => {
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
  return (
    <>
      <AnimateToCenter
        quoteHeight={quoteHeight}
        style={[styles.container, { bottom: bottomMargin }]}
        type={type}
        setViewToCenter={(v) => (mainViewToCenter = v)}>
        <Title friend={friend} />
        {type == 'image' ? (
          <Photo friend={friend} id={id} />
        ) : (
          <Quote
            setQuoteViewHeight={setQuoteViewHeight}
            friend={friend}
            id={id}
          />
        )}
        <TextBox setBottomMargin={setBottomMargin} type="comment" />
        <Action
          sendSuperLike={sendSuperLike}
          remainingSuperLikes={remainingSuperLikes}
          close={close}
          cancelText={translate('common.cancel')}
          hasSuperLikeFunc={true}
          likesText={`${translate('likesDecision.send_like')}`}
          onRegularLike={() => onRegularLike(id, type)}
        />
      </AnimateToCenter>
      {isSendLikeAnimationVisible && (
        <SendSuperLikesAnimation
          stopAnimation={() => setSendLikeAnimation(false)}
        />
      )}
    </>
  )
}
