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
  shouldAnimate
}) => {
  let mainViewToCenter: Animated.Value
  const imageQuoteAnimate = new Animated.Value(0)
  const commentAnimate = new Animated.Value(0)
  const [isSendLikeAnimationVisible, setSendLikeAnimation] =
    useState<boolean>(false)
  const [lock, setLock] = useState<boolean>(false)
  const [inputText, setInputText] = useState<string>('')
  const containerRef = useRef()
  const navigation = useNavigation()
  if (!id) {
    return null
  }
  const [element, setElement] = useState<TProfileMeasurement | null>(null)
  const {selectedElement, profileMeasurement} = useSelector((state: RootState) => state.likes)
  const [bottomMargin, setBottomMargin] = useState<number>(0)

  const [quoteHeight, setQuoteViewHeight] = useState<number>()
  const commentElementStyle: ViewStyle = {marginTop: -150}

  useEffect(() => {
    if(selectedElement?.elementType == 'image'){
      switch(selectedElement?.index){
        case 0:
          setElement(profileMeasurement['pic1View' as KeyType])
          return
        case 1:
          setElement(profileMeasurement['pic2View' as KeyType])
          return
        case 2:
          setElement(profileMeasurement['pic3View' as KeyType])
          return
        case 3:
          setElement(profileMeasurement['pic4View' as KeyType])
          return
        case 4:
          setElement(profileMeasurement['pic5View' as KeyType])
          return
        case 5:
          setElement(profileMeasurement['pic6View' as KeyType])
          return
      }
    } else if(selectedElement?.elementType == 'quote'){
      switch(selectedElement?.index){
        case 0:
          setElement(profileMeasurement['quote1View' as KeyType])
          return
        case 1:
          setElement(profileMeasurement['quote2View' as KeyType])
          return
        case 2:
          setElement(profileMeasurement['quote3View' as KeyType])
          return
      }
    }
  }, [selectedElement, profileMeasurement])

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
      // Animated.timing(mainViewToCenter, {
      //   toValue: 0,
      //   duration: 300,
      //   useNativeDriver: true,
      //   easing: Easing.linear,
      // }).start(cancel)
      cancel()
    }, 2200)
  }

  const close = () => {
    // if (!mainViewToCenter) {
    //   return
    // }
    // Animated.timing(mainViewToCenter, {
    //   toValue: 0,
    //   duration: 300,
    //   useNativeDriver: true,
    //   easing: Easing.ease,
    // }).start(cancel)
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
    actionSheet.current.show()
  }
  // const [containerHeight, setContainerHeight] = useState<number | null>(null)
  const [containerStyle, setContainerStyle] = useState<ViewStyle>({})
  useEffect(() => {
    if(lock) return
    Animated.timing(imageQuoteAnimate, {
      toValue: calculateToAnimateValue(),// Math.round(calculateToAnimateValue()) || 0, 
      duration: 600,
      useNativeDriver: false
    }).start()
    Animated.timing(commentAnimate, {toValue: (Math.abs(commentElementStyle?.marginTop)+10), duration: 750, useNativeDriver: false}).start()
    
    setTimeout(()=> {
      setLock(true)
    }, 1000)
  }, [imageQuoteAnimate])

  const calculateTopForImageQuote = () => {
    if(!element?.py || !containerStyle?.marginTop) return 0
    const parentElementMarginTop = element?.py < 0 ? 0 : element?.py
    return parentElementMarginTop - containerStyle?.marginTop
  }

  const calculateToAnimateValue = () => {
    const defaultTop = containerStyle?.marginTop as number  || 0
    // top to mid animation
    if(((element?.py < 0 ? 0 : element?.py) < defaultTop) ) {
      return Math.abs(calculateTopForImageQuote())+50 || 0
    }  else {
      return - Math.abs(calculateTopForImageQuote())+50
    }
    // else if(){
    //   // bottom to mid
    // }
  }
  
  const renderPhotoQuote = () => {
    return (
      <Animated.View style={{zIndex: 100, transform: [{translateY: imageQuoteAnimate}], position: 'absolute',
        alignSelf:'center', marginTop: calculateTopForImageQuote()}}
        
        >
       {type == 'image' ? (
         <Photo friend={friend} id={id} />
       ) : (
         <Quote
           setQuoteViewHeight={setQuoteViewHeight}
           friend={friend}
           id={id}
         />
       )}
     </Animated.View>
    )
       
       
    
  }
  const calculateCenter = (componentHeight: number) => {
    const center = Math.round(((SCREEN_HEIGHT) - componentHeight - (Math.abs(commentElementStyle?.marginTop)/2)) /2 )
    return center
  }
  return (
    <View ref={containerRef} onLayout={(event: LayoutChangeEvent) => {
      setContainerStyle({'marginTop': calculateCenter(event?.nativeEvent?.layout?.height)})
    }} style={{flex: 1,  position: 'absolute', marginTop: containerStyle?.marginTop, alignSelf:'center'}}>
      {renderPhotoQuote()}
      {/** 
       * Header/Title Bar with three dot action item
       */}
      <TitleBar
        friend={friend}
        openActionSheet={openActionSheet}
        hasStar={false}
        shouldAnimate = {shouldAnimate}
      />
      <View style={{height: element?.height, width: element?.width}}>

      </View>

      {
        /**
         * Comment/Message etc
         */


      }
      <Animated.View style={{transform: [{translateY: commentAnimate}], marginTop: commentElementStyle?.marginTop, paddingHorizontal: 20}}>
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
    </View>
  )
  // return (
  //   <>
  //     <View
  //       // quoteHeight={quoteHeight}
  //       style={{marginTop: 130}}
  //       // type={type}
  //       // containerHeight={containerHeight}
  //       // setViewToCenter={(v) => (mainViewToCenter = v)}
  //       >
  //       <View
  //         onLayout={(e: LayoutChangeEvent) =>
  //           setContainerHeight(
  //             e.nativeEvent.layout.height &&
  //             Math.round(e.nativeEvent.layout.height)
  //           )
  //         }>
  //         <TitleBar
  //           friend={friend}
  //           openActionSheet={openActionSheet}
  //           hasStar={false}
  //         />
  //         {type == 'image' ? (
  //           <Animated.View style={{transform: [{
  //             translateY: imageQuoteAnimate
  //           }]}}>
  //             <Photo friend={friend} id={id} />

  //           </Animated.View>

  //         ) : (
  //           <Quote
  //             setQuoteViewHeight={setQuoteViewHeight}
  //             friend={friend}
  //             id={id}
  //           />
  //         )}
  //         <TextBox
  //           inputText={inputText}
  //           setInputText={setInputText}
  //           setBottomMargin={setBottomMargin}
  //           type="comment"
  //         />
  //         <Action
  //           sendSuperLike={sendSuperLike}
  //           remainingSuperLikes={remainingSuperLikes}
  //           close={close}
  //           cancelText={translate('common.cancel')}
  //           hasSuperLikeFunc={true}
  //           likesText={`${translate('likesDecision.send_like')}`}
  //           sendLike={() => {
  //             sendLike()
  //             ampli.clickSendLike()
  //             if (type == 'image') {
  //               mutateUpsertGrade({
  //                 recipient_user_id: friend.id,
  //                 liked: true,
  //                 image_id: id,
  //                 source: from,
  //                 comment: inputText,
  //               })
  //             } else {
  //               mutateUpsertGrade({
  //                 recipient_user_id: friend.id,
  //                 liked: true,
  //                 quote_id: id,
  //                 source: from,
  //                 comment: inputText,
  //               })
  //             }
  //           }}
  //         />
  //       </View>
  //     </View>
  //     {isSendLikeAnimationVisible && (
  //       <SendSuperLikesAnimation
  //         stopAnimation={() => setSendLikeAnimation(false)}
  //       />
  //     )}
  //     <ActionSheetInDiscover
  //       closeModal={() => close()}
  //       recommendedUser={friend}
  //       actionSheet={actionSheet}
  //       mutateReportOrUnmatchGrade={mutateReportOrUnmatchGrade}
  //       reportReasonData={reportReasonData}
  //       options={['Report post', 'Report Post and Block User', 'Cancel']}
  //       actionTitle={translate('discover.wouldLikeToReportPost')}
  //     />
  //   </>
  // )
}
