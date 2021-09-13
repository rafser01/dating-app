import React from 'react'
import { useEffect } from 'react'
import OverlappingImages from '../../components/OverlappingImages'
import { useAuthContext } from '../../contexts/auth'
import { useUserImageContext, useUserImages } from '../../contexts/user-image'
import { ItsAMatchProps } from './ItsAMatch.props'
import {
  ItsAMatchContainer,
  ItsAMatchTitle,
  ItsAMatchText,
  ItsAMatchOverlappingImageContent,
  ItsAMatchButton,
  ItsAMatchButtonStart,
} from './ItsAMatch.styled'

const ItsAMatch = ({ navigation, route }: ItsAMatchProps) => {
  const { user } = useAuthContext()
  const { getUserImages } = useUserImageContext()
  const { matchedUser, goBackTo } = route.params
  const userImages = useUserImages(user?.id)
  const matchedImages = useUserImages(matchedUser.id)

  useEffect(() => {
    if (matchedImages.length === 0) {
      getUserImages(matchedUser.id)
    }
  }, [matchedImages])
  return (
    <ItsAMatchContainer>
      <ItsAMatchTitle>{`It's a match!`}</ItsAMatchTitle>
      <ItsAMatchText>You and {matchedUser.first_name} matched!</ItsAMatchText>
      <ItsAMatchOverlappingImageContent>
        {userImages.length > 0 && matchedImages.length > 0 && (
          <OverlappingImages
            sources={[userImages[0].url, matchedImages[0].url]}
            size={120}
          />
        )}
      </ItsAMatchOverlappingImageContent>
      <ItsAMatchButton
        onPress={() => {
          if (goBackTo) {
            navigation.navigate(goBackTo)
          } else {
            navigation.goBack()
          }
        }}>
        Keep Matching
      </ItsAMatchButton>
      <ItsAMatchButtonStart>Start the chat</ItsAMatchButtonStart>
    </ItsAMatchContainer>
  )
}

export default ItsAMatch
