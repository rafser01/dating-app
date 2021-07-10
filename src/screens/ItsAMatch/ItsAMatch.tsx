import React from 'react'
import OverlappingImages from '../../components/OverlappingImages'
import {
  ItsAMatchContainer,
  ItsAMatchTitle,
  ItsAMatchText,
  ItsAMatchOverlappingImageContent,
  ItsAMatchButton,
  ItsAMatchButtonStart,
} from './ItsAMatch.styled'

const ItsAMatch = () => {
  return (
    <ItsAMatchContainer>
      <ItsAMatchTitle>
        {`It's a
match!`}
      </ItsAMatchTitle>
      <ItsAMatchText>You and Jen matched!</ItsAMatchText>
      <ItsAMatchOverlappingImageContent>
        <OverlappingImages
          sources={[
            'https://picsum.photos/id/1062/1080/1080',
            'https://picsum.photos/id/433/1080/1080',
          ]}
          size={140}
        />
      </ItsAMatchOverlappingImageContent>
      <ItsAMatchButton onPress={() => console.log('press')}>
        Keep Matching
      </ItsAMatchButton>
      <ItsAMatchButtonStart>Start the chat</ItsAMatchButtonStart>
    </ItsAMatchContainer>
  )
}

export default ItsAMatch
