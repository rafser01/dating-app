import React, { useRef, useState } from 'react'
import { TextInput } from 'react-native'
import ActionSheet from 'react-native-actionsheet'
import { AboutMeContainer, AboutMeContainerText } from './AboutMe.styled'

const AboutMe = () => {
  const [isValid, setIsValid] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [aboutMe, setAboutMe] = useState('')

  const onUpdateAboutMe = () => {
    setShowModal(!showModal)
    setIsValid(!isValid)
  }

  const actionSheet = useRef()
  const optionArray = ['Update', 'Cancel']

  const showActionSheet = () => {
    actionSheet?.current.show()
  }

  return (
    <AboutMeContainer valid={isValid} onPress={showActionSheet}>
      {!showModal ? (
        <AboutMeContainerText valid={isValid}>
          {aboutMe || 'A little about you...'}
        </AboutMeContainerText>
      ) : (
        <TextInput value={aboutMe} onChangeText={setAboutMe} />
      )}

      <ActionSheet
        ref={actionSheet}
        title="Would you like to update your about me?"
        options={optionArray}
        cancelButtonIndex={1}
        tintColor="#000"
        onPress={index => {
          if (index === 0) {
            onUpdateAboutMe()
          } else {
            return
          }
        }}
      />
    </AboutMeContainer>
  )
}

export default AboutMe
