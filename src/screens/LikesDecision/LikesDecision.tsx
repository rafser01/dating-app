import React, { useEffect, useState, useRef } from 'react'
import { Animated, Platform, View, ViewStyle } from 'react-native'

import { translate } from '../../i18n'
import { TLikesDecision } from './LikesDecision.props'

import { Action } from './component/Action'
import { TextBox } from './component/TextBox'

import { ActionSheetInDiscover } from '../../components/ActionSheet/ActionSheetInDiscover'
import { TitleBar } from './component/TitleBar'
import { ampli } from '../../ampli'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'

import { SCREEN_HEIGHT } from '../../constants'
import { ImageQuoteAnimatedView } from './component/ImageQuoteAnimatedView'
import { DecisionContainer } from './component/DecisionContainer'
import { extractSelectedElement } from '../../utils/helper'
import { styles } from './LikesDecision.styles'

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
  setSendLikeAnimation,
}) => {
  const commentAnimate = useRef(new Animated.Value(0)).current
  const commentOpacity = useRef(new Animated.Value(1)).current

  const [lock, setLock] = useState<boolean>(false)
  const [inputText, setInputText] = useState<string>('')

  const commentViewRef = useRef()
  const titleViewRef = useRef()
  // const decisionContainerRef = useRef()
  if (!id) {
    return null
  }
  const [element, setElement] = useState<TProfileMeasurement | null>(null)
  const { selectedElement, profileMeasurement } = useSelector(
    (state: RootState) => state.likes
  )
  const [bottomMargin, setBottomMargin] = useState<number>(0)

  const [containerStyle, setContainerStyle] = useState<ViewStyle>({})
  const commentElementStyle: ViewStyle = {
    marginTop: Platform.OS == 'ios' ? -0 : -(SCREEN_HEIGHT * 0.1),
  }

  useEffect(() => {
    extractSelectedElement(setElement, selectedElement, profileMeasurement)
  }, [selectedElement, profileMeasurement])

  const actionSheet = useRef()

  const sendSuperLike = () => {
    if (remainingSuperLikes <= 0) {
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
    close()
    setSendLikeAnimation(true)
  }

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
      Animated.timing(commentOpacity, {
        toValue: 0,
        duration: 100,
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
    setShowTab(false)
  }, [])
  const openActionSheet = () => {
    if (!friend) {
      return
    }
    actionSheet?.current?.show()
  }

  const animateComment = () => {
    // if(Platform.OS == 'android' && type=='quote'){
    //   return
    // }
    Animated.timing(commentAnimate, {
      toValue:
        Math.abs(commentElementStyle?.marginTop) +
        (Platform.OS == 'ios'
          ? type == 'quote'
            ? 30
            : 10
          : SCREEN_HEIGHT * 0.02),
      duration: 200,
      useNativeDriver: true,
    }).start()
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

  return (
    <DecisionContainer
      // ref={decisionContainerRef}
      calculateCenter={calculateCenter}
      containerStyle={containerStyle}
      setContainerStyle={setContainerStyle}>
      {
        <ImageQuoteAnimatedView
          id={id}
          element={element as TProfileMeasurement}
          friend={friend}
          type={type}
          animateComment={animateComment}
          lock={lock}
          setLock={setLock}
          containerStyle={containerStyle}
          setElement={Platform.OS == 'android' ? null : setElement}
        />
      }
      {/**
       * Header/Title Bar with three dot action item
       */}
      <TitleBar
        ref={titleViewRef}
        friend={friend}
        openActionSheet={openActionSheet}
        hasStar={false}
      />
      {
        //TODO: issue to jumping, setElement
      }
      <View style={{ height: element?.height, width: element?.width }}></View>

      {/**
       * Comment/Message etc
       */}
      <Animated.View
        ref={commentViewRef}
        style={[
          {
            transform: [
              {
                translateY: commentAnimate.interpolate({
                  inputRange: [0, 100],
                  outputRange: [0, 100],
                }),
              },
            ],
            marginTop: commentElementStyle?.marginTop,
            opacity: commentOpacity.interpolate({
              inputRange: [0, 0.5, 1],
              outputRange: [0, 0.5, 1],
            }),
          },
          styles.messageOrComment,
        ]}>
        <TextBox
          inputText={inputText}
          setInputText={setInputText}
          setBottomMargin={(height) => {
            setBottomMargin(height)
            if (height) {
              titleViewRef?.current && titleViewRef?.current?.onClose()
            } else {
              titleViewRef?.current && titleViewRef?.current?.open()
            }
          }}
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
      </Animated.View>
      <ActionSheetInDiscover
        closeModal={() => close()}
        recommendedUser={friend}
        actionSheet={actionSheet}
        mutateReportOrUnmatchGrade={mutateReportOrUnmatchGrade}
        reportReasonData={reportReasonData}
        options={['Report post', 'Report Post and Block User', 'Cancel']}
        actionTitle={translate('discover.wouldLikeToReportPost')}
      />
    </DecisionContainer>
  )
}
