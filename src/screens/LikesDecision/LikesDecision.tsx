import React, { useEffect, useState, useRef } from 'react'
import { Animated, Easing, LayoutChangeEvent, View, ViewStyle } from 'react-native'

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
import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import { KeyType, TProfileMeasurement } from '../../store/likes/Likes.type'
import { SCREEN_HEIGHT } from '../../constants'
import { ImageQuoteAnimatedView } from './component/ImageQuoteAnimatedView'
import { DecisionContainer } from './component/DecisionContainer'
import { extractSelectedElement } from '../../utils/helper'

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
  setSendLikeAnimation
}) => {
  // let mainViewToCenter: Animated.Value
  // const imageQuoteAnimate = new Animated.Value(0)
  const commentAnimate = new Animated.Value(0)
  // const [isSendLikeAnimationVisible, setSendLikeAnimation] =
  //   useState<boolean>(false)
  const [lock, setLock] = useState<boolean>(false)
  const [inputText, setInputText] = useState<string>('')
  // const containerRef = useRef()
  // const imageQuoteViewRef = useRef()
  const commentViewRef = useRef()
  const titleViewRef = useRef()
  if (!id) {
    return null
  }
  const [element, setElement] = useState<TProfileMeasurement | null>(null)
  const {selectedElement, profileMeasurement} = useSelector((state: RootState) => state.likes)
  const [bottomMargin, setBottomMargin] = useState<number>(0)
  // const calculateTopForImageQuote = () => {
  //   if(!element?.py || !containerStyle?.marginTop) return 0
  //   const parentElementMarginTop = element?.py < 0 ? 0 : element?.py
  //   return parentElementMarginTop - (containerStyle?.marginTop || 0)
  // }
  // const [quoteHeight, setQuoteViewHeight] = useState<number>()
  const [containerStyle, setContainerStyle] = useState<ViewStyle>({})
  const commentElementStyle: ViewStyle = {marginTop: -150}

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
      commentAnimate.setValue(-150)

      const existingTop = py - (element?.height+70)

      commentAnimate.setValue(existingTop)
      Animated.timing(commentAnimate, {toValue: -60, duration: 200, useNativeDriver: false}).start()

    })
    setTimeout(() => {
      cancel()
    }, 150);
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


  // useEffect(() => {
  //   if(lock) return
  //   Animated.timing(imageQuoteAnimate, {
  //     toValue: calculateToAnimateValue(),
  //     duration: 600,
  //     useNativeDriver: false
  //   }).start()
  //   animateComment()
    
    
  //   setTimeout(()=> {
  //     setLock(true)
  //   }, 1000)
  // }, [imageQuoteAnimate])

  const animateComment = ()=> {
    Animated.timing(commentAnimate, {toValue: (Math.abs(commentElementStyle?.marginTop)+10), duration: 750, useNativeDriver: false}).start()
  }

  

  // const calculateToAnimateValue = () => {
  //   const defaultTop = containerStyle?.marginTop as number  || 0

  //   if(((element?.py < 0 ? 0 : element?.py) < defaultTop) ) {
  //     return Math.abs(calculateTopForImageQuote())+50 || 0
  //   }  else {
  //     return - Math.abs(calculateTopForImageQuote())+50
  //   }
  // }
  
  // const renderPhotoQuote = () => {
  //   return (
  //     <Animated.View ref={imageQuoteViewRef} style={{zIndex: 100, transform: [{translateY: imageQuoteAnimate}], position: 'absolute',
  //       alignSelf:'center', marginTop: calculateTopForImageQuote()}}>
  //      {type == 'image' ? (
  //        <Photo friend={friend} id={id} />
  //      ) : (
  //        <Quote
  //          setQuoteViewHeight={() =>{}}
  //          friend={friend}
  //          id={id}
  //        />
  //      )}
  //    </Animated.View>
  //   )
       
       
    
  // }
  const calculateCenter = (componentHeight: number) => {
    const center = Math.round(((SCREEN_HEIGHT) - componentHeight - (Math.abs(commentElementStyle?.marginTop as number)/2)) /2 )
    return center
  }
  return (
    <DecisionContainer  calculateCenter={calculateCenter} containerStyle={containerStyle}
     setContainerStyle={setContainerStyle} >
      {<ImageQuoteAnimatedView id={id} element={element as TProfileMeasurement} friend={friend} type={type} animateComment={animateComment} lock={lock} setLock={setLock} containerStyle={containerStyle}
      />}
      {/** 
       * Header/Title Bar with three dot action item
       */}
      <TitleBar
        ref={titleViewRef}
        friend={friend}
        openActionSheet={openActionSheet}
        hasStar={false}
      />
      <View style={{height: element?.height, width: element?.width}}>

      </View>

      {
        /**
         * Comment/Message etc
         */


      }
      <Animated.View ref={commentViewRef} style={{transform: [{translateY: commentAnimate}], marginTop: commentElementStyle?.marginTop, paddingHorizontal: 20}}>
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
