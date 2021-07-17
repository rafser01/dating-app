import React, { useState } from 'react'
import { SafeAreaView } from 'react-native'
import {
  SettingsEditPofileHeader,
  SettingsEditPofileContent,
  SettingsEditPofileModalHeaderButton,
} from './SettingsEditPofile.styled'
import { SettingsEditPofileProps } from './SettingsEditPofile.props'
import Text from '../../../../components/Text'
import { theme } from '../../../../theme'
import UploadImage from '../../../../components/UploadImage'
import { Answer } from '../../../../models/answer.model'
import ProfileAnswers from '../../../../components/ProfileAnswers'
import { UploadImageType } from '../../../../types/upload-image'
import { Divider } from 'react-native-paper'
import { useAuthContext } from '../../../../contexts/auth'
import { ScrollView } from 'react-native-gesture-handler'

const initialAnswers: Answer[] = [
  {
    id: 1,
    title: '',
    text: '',
    required: true,
  },
  {
    id: 2,
    title: '',
    text: '',
    required: true,
  },
  {
    id: 3,
    title: '',
    text: '',
    required: true,
  },
]

const SettingsEditPofile = ({ onCancel, onDone }: SettingsEditPofileProps) => {
  const { user } = useAuthContext()
  const [photos, setPhotos] = useState<UploadImageType[]>([])
  const [answers, setAnswers] = useState<Answer[]>([])
  const [isPhotoValid, setIsPhotoValid] = useState<boolean>(false)
  const [isAnswersValid, setIsAnswersValid] = useState<boolean>(false)
  const [showMessageInValid, setShowMessageInValid] = useState<boolean>(false)

  const handlePhotos = (photos: UploadImageType[]) => {
    setPhotos(photos)
    setIsPhotoValid(photos.length === 6)
  }

  const handleAnswers = (answers: Answer[]) => {
    setAnswers(answers)
    setIsAnswersValid(answers.length === 3)
  }

  const handleDone = () => {
    if (photos.length < 6 || answers.length < 3) {
      setShowMessageInValid(true)
      setInterval(() => {
        setShowMessageInValid(false)
      }, 5000)
    } else {
      onDone()
    }
  }

  return (
    <SafeAreaView>
      <SettingsEditPofileHeader>
        <Text size={20} align="center" weight="bold">
          {(user && user.first_name) || ''}
        </Text>
        <SettingsEditPofileModalHeaderButton
          style={{ position: 'absolute', top: 15, left: 20 }}
          onPress={() => onCancel()}>
          <Text size={15} color="primary">
            Cancel
          </Text>
        </SettingsEditPofileModalHeaderButton>
        <SettingsEditPofileModalHeaderButton
          disabled={false}
          style={{ position: 'absolute', top: 15, right: 20 }}
          onPress={() => handleDone()}>
          <Text
            size={15}
            color="primary"
            style={{ color: theme.colors.primary }}>
            Done
          </Text>
        </SettingsEditPofileModalHeaderButton>
      </SettingsEditPofileHeader>
      <Text
        align="center"
        size={25}
        style={{
          marginTop: 15,
          marginBottom: 5,
        }}>
        Edit Profile
      </Text>
      <Divider />
      <ScrollView>
        <SettingsEditPofileContent style={{ marginBottom: 100 }}>
          {showMessageInValid && (
            <Text
              size={12}
              align="center"
              color="font"
              style={{
                marginBottom: -15,
              }}>
              Gather requires six user images and three responses to ensure you
              get the best matches possible
            </Text>
          )}
          <Text
            font="system"
            size={16}
            weight="bold"
            color="paragraph"
            style={{
              marginTop: 20,
              marginBottom: -15,
            }}>
            My Photos
          </Text>

          <UploadImage
            showPrompt={true}
            showRequired={false}
            qty={6}
            onLoaded={handlePhotos}
          />

          <Text
            font="system"
            size={16}
            weight="bold"
            color="paragraph"
            style={{
              marginTop: 20,
            }}>
            My Answers
          </Text>

          <ProfileAnswers
            showRequired={false}
            initialAnswers={initialAnswers}
            onChangeAnswers={handleAnswers}
          />
        </SettingsEditPofileContent>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SettingsEditPofile
