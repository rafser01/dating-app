import React, { useEffect, useState } from 'react'
import { Animated, Easing } from 'react-native'
import { AnimateToCenter } from '../../components/Animate/AnimateToCenter/AnimateToCenter'
import { translate } from '../../i18n'
import { Action } from './component/Action'
import { Photo } from './component/Photo'
import { Quote } from './component/Quote'
import { TextBox } from './component/TextBox'
import { Title } from './component/Title'
import { TLikesDecision } from './LikesDecision.props'
import { styles } from './LikesDecision.styles'

export const LikesReceive: React.FC<TLikesDecision> = ({
  friend,
  id,
  type,
  cancel,
  onRegularLike,
  setShowTab,
}) => {
  let mainViewToCenter: Animated.Value
  const [isSuperLike] = useState<boolean>(false)
  const [bottomMargin, setBottomMargin] = useState<number>(0)
  const [quoteHeight, setQuoteViewHeight] = useState<number>()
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
  return (
    <AnimateToCenter
      quoteHeight={quoteHeight}
      type={type}
      setViewToCenter={(v) => (mainViewToCenter = v)}
      style={[styles.container, { bottom: bottomMargin }]}>
      <Title hasStar={isSuperLike} friend={friend} />
      {type == 'image' ? (
        <Photo
          comment="Someone liked you"
          isSuperLike={isSuperLike}
          friend={friend}
          id={id}
        />
      ) : (
        <Quote
          setQuoteViewHeight={setQuoteViewHeight}
          friend={friend}
          id={id}
        />
      )}
      <TextBox setBottomMargin={setBottomMargin} type="message" />
      <Action
        isSuperLike={isSuperLike}
        close={close}
        cancelText={translate('common.cancel')}
        hasSuperLikeFunc={false}
        likesText={`${translate('likesDecision.matchWith')} ${
          friend.first_name
        }`}
        onRegularLike={() => onRegularLike(id, type)}
      />
    </AnimateToCenter>
  )
}
