// import React, { useEffect, useState } from 'react'
// import { useQuery } from 'react-query'

// import { getConversation } from '../../fetchers/conversations'
// import { TConversation } from '../../fetchers/conversations.types'
// import OverlappingImages from '../../components/OverlappingImages'
// import { ItsAMatchProps } from './ItsAMatch.props'
// import {
//   ItsAMatchContainer,
//   ItsAMatchTitle,
//   ItsAMatchOverlappingImageContent,
//   ItsAMatchButton,
//   ItsAMatchButtonStart,
//   LoaderContainer,
// } from './ItsAMatch.styled'
// import { useSelector } from 'react-redux'
// import { AppDispatch, RootState } from '../../store'
// import { Alert, StyleSheet } from 'react-native'
// import { translate } from '../../i18n'
// import { getImageUrl } from '../../utils/media'
// import { ampli } from '../../ampli'
// import { useDispatch } from 'react-redux'
// import { setConversation, updateMatchedApiResponse } from '../../store/matches'
// import { TUser } from '../../fetchers/users.types'
// import { ActivityIndicator } from 'react-native-paper'
// import { theme } from '../../theme'
// import Modal from 'react-native-modal'

// const ItsAMatch = ({
//   navigation,
//   isVisible,
//   setVisibility,
//   setRecommendations,
// }: ItsAMatchProps) => {
//   const { user } = useSelector((state: RootState) => state.auth)
//   const [isLoader, setLoader] = useState<boolean>(false)
//   const [channelUrl, setChannelUrl] = useState<string | null>(null)
//   const [conversationUser, setConversationUser] = useState<TUser | null>(null)
//   const { isConversationsLoading, matchedApiResponse, loading } = useSelector(
//     (state: RootState) => state.matches
//   )

//   useEffect(() => {
//     if (
//       isVisible &&
//       matchedApiResponse?.channel_id &&
//       matchedApiResponse?.matched_user &&
//       !conversationUser
//     ) {
//       setChannelUrl(matchedApiResponse?.channel_id)
//       setConversationUser(matchedApiResponse?.matched_user)
//       dispatch(updateMatchedApiResponse(null))
//     }
//   }, [matchedApiResponse, loading, isVisible])
//   const dispatch = useDispatch<AppDispatch>()
//   const {
//     data: conversation,
//     isLoading: isMatchedConversationLoading,
//     isError,
//     error,
//     refetch,
//   } = useQuery<TConversation | null, Error>({
//     enabled: !!channelUrl,
//     queryKey: ['Conversation', channelUrl],
//     queryFn: () => (channelUrl ? getConversation(channelUrl) : null),
//   })

//   const fetchAgain = async () => {
//     setLoader(true)
//     await refetch()
//     setLoader(false)
//   }

//   useEffect(() => {
//     if (isMatchedConversationLoading == false && !conversation) {
//       fetchAgain()
//     }
//   }, [isMatchedConversationLoading])

//   const goToChat = async () => {
//     if (isError) {
//       Alert.alert(`Conversation Error`, error.message)
//       return
//     }
//     if (conversation) {
//       setRecommendations && setRecommendations()
//       setVisibility(false)
//       dispatch(setConversation(conversation))
//       navigation.push('MESSAGES_NAVIGATOR')
//     } else {
//       Alert.alert(
//         translate('itsAMatch.conversationError'),
//         translate('itsAMatch.conversationNotFound')
//       )
//     }
//   }
//   const matchedUserAvatar = conversationUser?.images?.filter(
//     (item) => !item.deleted && item.visible
//   )
//   const avatarMe = user?.images?.filter((item) => !item.deleted && item.visible)
//   return (
//     <Modal
//       style={styles.modal}
//       isVisible={isVisible}
//       animationInTiming={400}
//       animationIn={'slideInUp'}
//       animationOut={'slideOutDown'}>
//       <ItsAMatchContainer>
//         <ItsAMatchTitle>{translate('itsAMatch.youMatched')}</ItsAMatchTitle>
//         <ItsAMatchOverlappingImageContent>
//           {(user?.avatar_url || avatarMe) &&
//           ((matchedUserAvatar && matchedUserAvatar?.length) ||
//             conversationUser?.avatar_url) ? (
//             <OverlappingImages
//               sources={[
//                 (avatarMe &&
//                   avatarMe?.length &&
//                   getImageUrl(avatarMe[0], { isCircle: true })) ||
//                   (user?.avatar_url as string),
//                 matchedUserAvatar && matchedUserAvatar?.length
//                   ? getImageUrl(matchedUserAvatar[0], { isCircle: true })
//                   : conversationUser?.avatar_url || '',
//               ]}
//               size={120}
//             />
//           ) : (
//             <ActivityIndicator size={'small'} color={theme.colors.white} />
//           )}
//         </ItsAMatchOverlappingImageContent>
//         <ItsAMatchButton
//           onPress={() => {
//             ampli.clickKeepMatching()
//             setVisibility(false)
//           }}>
//           {translate('itsAMatch.keepMatching')}
//         </ItsAMatchButton>
//         {isConversationsLoading ||
//         isMatchedConversationLoading ||
//         isLoader ||
//         !conversation ? (
//           <LoaderContainer>
//             <ActivityIndicator size={'small'} color={theme.colors.white} />
//           </LoaderContainer>
//         ) : (
//           <ItsAMatchButtonStart onPress={goToChat}>
//             {translate('itsAMatch.startTheChat')}
//           </ItsAMatchButtonStart>
//         )}
//       </ItsAMatchContainer>
//     </Modal>
//   )
// }

// export default ItsAMatch

// const styles = StyleSheet.create({
//   modal: { margin: 0 },
// })
