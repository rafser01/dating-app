import React, { useEffect, useState, useRef } from 'react'
import { Animated, Platform, View, ViewStyle } from 'react-native'
import { useSelector } from 'react-redux'

import { RecommendedUser } from '../../fetchers/users.types'
import { translate } from '../../i18n'
import { RootState } from '../../store'
import { Action } from './component/Action'

import { TextBox } from './component/TextBox'
import { TLikesDecision } from './LikesDecision.props'

import { ActionSheetInDiscover } from '../../components/ActionSheet/ActionSheetInDiscover'
import { TitleBar } from './component/TitleBar'
import { DecisionContainer } from './component/DecisionContainer'
import { SCREEN_HEIGHT } from '../../constants'
import { ImageQuoteAnimatedView } from './component/ImageQuoteAnimatedView'
import { extractSelectedElement } from '../../utils/helper'
import { styles } from './LikesDecision.styles'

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
  const [bottomMargin, setBottomMargin] = useState<number>(0)
  // const [quoteHeight, setQuoteViewHeight] = useState<number>()
  const [inputText, setInputText] = useState<string>('')
  const { user } = useSelector((state: RootState) => state.auth)
  const { profileMeasurement } = useSelector((state: RootState) => state.likes)
  const actionSheet = useRef()
  const titleViewRef = useRef()
  const commentViewRef = useRef()
  const commentElementStyle: ViewStyle = {
    marginTop: Platform.OS == 'ios' ? -140 : -(SCREEN_HEIGHT * 0.1),
  }
  const [containerStyle, setContainerStyle] = useState<ViewStyle>({})
  const [element, setElement] = useState<TProfileMeasurement | null>(null)
  const [lock, setLock] = useState<boolean>(false)
  const commentAnimate = useRef(new Animated.Value(0)).current

  const close = () => {
    titleViewRef?.current && titleViewRef?.current?.onClose()
    commentViewRef.current?.measure((_fx, _fy, _width, _height, _px, py) => {
      const existingTop = py - (element?.height + 70)

      commentAnimate.setValue(existingTop)
      Animated.timing(commentAnimate, {
        toValue: -60,
        duration: 200,
        useNativeDriver: true,
      }).start()
    })
    cancel()
  }
  useEffect(() => {
    if (type == 'quote' && bottomMargin != 0) {
      setBottomMargin(20)
    }
  }, [bottomMargin])

  useEffect(() => {
    extractSelectedElement(
      setElement,
      { elementType: 'image', index: 0 },
      profileMeasurement
    )
  }, [])

  useEffect(() => {
    setShowTab(false)
  }, [])

  const openActionSheet = () => {
    if (!friend) {
      return
    }
    actionSheet?.current?.show()
  }
  const calculateCenter = (componentHeight: number) => {
    const center = Math.round(
      (SCREEN_HEIGHT -
        componentHeight -
        Math.abs(commentElementStyle?.marginTop as number) / 2) /
        2
    )
    return center
  }
  const animateComment = () => {
    Animated.timing(commentAnimate, {
      toValue:
        Math.abs(commentElementStyle?.marginTop as number) +
        (Platform.OS == 'ios' ? 30 : SCREEN_HEIGHT * 0.02),
      duration: 200,
      useNativeDriver: true,
    }).start()
  }
  return (
    <DecisionContainer
      calculateCenter={calculateCenter}
      containerStyle={containerStyle}
      setContainerStyle={setContainerStyle}>
      {
        <ImageQuoteAnimatedView
          comment={
            friend?.comment
              ? friend.comment
              : friend?.super_like
              ? translate('likesDecision.sent_You_A_superlike')
              : translate('likesDecision.liked_your_photo')
          }
          animateComment={animateComment}
          element={element}
          friend={user as RecommendedUser}
          id={
            (friend?.liked_image_id as string) ||
            (user?.images?.length && (user?.images[0].id as string)) ||
            ''
          }
          lock={lock}
          setLock={setLock}
          type={type}
          containerStyle={containerStyle}
          setElement={Platform.OS == 'ios' && setElement}
        />
      }

      <TitleBar
        ref={titleViewRef}
        friend={friend}
        hasStar={friend?.super_like}
        openActionSheet={openActionSheet}
      />
      <View
        style={{
          height: Math.abs(element?.height || 0),
          width: element?.width,
        }}></View>

      <Animated.View
        ref={commentViewRef}
        style={[
          {
            transform: [
              {
                translateY: commentAnimate.interpolate({
                  inputRange: [10, 30],
                  outputRange: [0, Platform.OS == 'ios' ? 20 : 23],
                }),
              },
            ],
            marginTop: commentElementStyle?.marginTop,
          },
          styles.messageOrComment,
        ]}>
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
            friend?.first_name
          }`}
          sendLike={() => {
            sendLike()
            const trimmedMessage =
              inputText && inputText.trim() ? inputText.trim() : null
            if (type == 'image') {
              mutateUpsertGrade({
                recipient_user_id: friend?.id,
                liked: true,
                image_id: id,
                source: from,
                message: trimmedMessage,
              })
            } else {
              mutateUpsertGrade({
                recipient_user_id: friend?.id,
                liked: true,
                quote_id: id,
                source: from,
                message: trimmedMessage,
              })
            }
          }}
        />
      </Animated.View>
      <ActionSheetInDiscover
        closeModal={() => close()}
        recommendedUser={friend}
        actionSheet={actionSheet}
        mutateReportOrUnmatchGrade={mutateReportOrUnmatchGrade}
        reportReasonData={reportReasonData}
      />
    </DecisionContainer>
  )
}
