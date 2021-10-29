import React, { useEffect, useRef, useState } from 'react'
import { Modal, TextInput, Text, Pressable, View } from 'react-native'
import ActionSheet from 'react-native-actionsheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { IconButton } from 'react-native-paper'
import { Picker } from '@react-native-picker/picker'

import Margin from '../Margin'
import { theme } from '../../theme'
import {
  WorkEducationContainer,
  WorkEducationContainerText,
  IconRightButton,
} from './WorkEducation.styled'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import RightIcon from '../../assets/icons/right-icon.png'
import { useUserContext, useUserProfile } from '../../contexts/user'
import { useAuthContext } from '../../contexts/auth'
import messageHandler from '../../utils/message-handler'

const EducationModal = () => {
  const { top } = useSafeAreaInsets()
  const { user } = useAuthContext()
  const userProfile = useUserProfile(user?.id)
  const { updateUserProfile, getUserProfile } = useUserContext()

  const [isValid, setIsValid] = useState<boolean>(false)
  const [showModal, setShowModal] = useState<boolean>(false)
  const [showPicker, setShowPicker] = useState<boolean>(false)
  const [education, setEducation] = useState<string[] | undefined>([])
  const [institution, setInstitution] = useState<string | undefined>(
    education?.[0] || ''
  )
  const [gradYear, setGradYear] = useState<string | undefined>(
    education?.[1] || ''
  )

  const actionSheet: any = useRef()
  const optionArray = isValid ? ['Update', 'Cancel'] : ['Add', 'Cancel']

  useEffect(() => {
    if (institution === '' || gradYear === '') {
      if (user) {
        getUserProfile(user?.id)
        console.log('fetch user')
      }
    }
  }, [institution, gradYear])

  useEffect(() => {
    if (userProfile) {
      const education = userProfile?.education
      const educationArray = education?.split(' ')
      const institution = educationArray?.[0]
      const gradYear = educationArray?.[1]
      setEducation(educationArray)
      setInstitution(institution)
      setGradYear(gradYear)
    }
  }, [userProfile])

  useEffect(() => {
    if (
      (institution !== '' && institution !== undefined) ||
      (gradYear !== '' && gradYear !== undefined)
    ) {
      setIsValid(true)
    }
  }, [institution, gradYear])

  const onShowPicker = () => {
    //TODO: auto hide the date picker
    setShowPicker(!showPicker)
  }

  const onUpdateEducation = () => {
    setShowModal(!showModal)
  }

  const onRequestClose = () => {
    setShowModal(!showModal)
  }

  const updateEducation = () => {
    if (institution !== '' || gradYear !== '') {
      updateUserProfile({
        education: `${institution} ${gradYear}`,
      })
        .then(() => {
          if (institution) {
            setIsValid(true)
          }
        })
        .catch(err => {
          messageHandler.danger(err.message)
        })
    }
    setShowModal(false)
  }

  const showActionSheet = () => {
    actionSheet?.current.show()
  }

  return (
    <WorkEducationContainer valid={isValid} onPress={showActionSheet}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <WorkEducationContainerText valid={isValid}>
          {(institution && gradYear && `${institution} ${gradYear}`) ||
            'Add education'}
        </WorkEducationContainerText>
        <IconRightButton source={RightIcon} />
      </View>

      <ActionSheet
        ref={actionSheet}
        title={
          isValid
            ? 'Would you like to update your education?'
            : 'Would you like to add your education?'
        }
        options={optionArray}
        cancelButtonIndex={1}
        tintColor="#000"
        onPress={index => {
          if (index === 0) {
            onUpdateEducation()
          } else {
            return
          }
        }}
      />

      <Modal
        visible={showModal}
        animated={true}
        onRequestClose={onRequestClose}
        animationType="slide">
        <Margin mt={`${top}px`} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <TouchableOpacity onPress={onRequestClose}>
            <IconButton
              icon="arrow-left"
              color={theme.colors.primary}
              size={24}
              onPress={onRequestClose}
            />
          </TouchableOpacity>
          <Text
            style={{
              color: 'black',
              fontWeight: 'bold',
              fontSize: 16,
              alignSelf: 'center',
            }}>
            Add education
          </Text>
          <Pressable
            onPress={updateEducation}
            disabled={!institution || !gradYear}
            style={{
              height: 40,
              width: 60,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 10,
            }}>
            <Text
              style={{
                color:
                  !institution || !gradYear ? theme.colors.disabled : 'black',
                fontWeight: 'bold',
                fontSize: 16,
              }}>
              Add
            </Text>
          </Pressable>
        </View>
        <View
          style={{
            flex: 1,
            backgroundColor: '#f6f6f6',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <View>
            <TextInput
              placeholder="Institution"
              value={institution}
              multiline={true}
              onChangeText={setInstitution}
              style={{
                height: 40,
                width: SCREEN_WIDTH * 0.9,
                marginHorizontal: SCREEN_WIDTH * 0.05,
                backgroundColor: 'white',
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderRadius: 20,
                color: 'black',
                fontSize: 16,
                marginVertical: 20,
              }}
            />
            <Pressable
              onPress={onShowPicker}
              style={{
                height: 40,
                width: SCREEN_WIDTH * 0.9,
                marginHorizontal: SCREEN_WIDTH * 0.05,
                backgroundColor: 'white',
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderRadius: 20,
              }}>
              <Text
                style={{
                  color: !gradYear ? theme.colors.disabled : 'black',
                  fontSize: 16,
                }}>
                {gradYear || 'Graduation year'}
              </Text>
            </Pressable>
          </View>

          {showPicker && (
            <View
              style={{
                backgroundColor: 'white',
                width: SCREEN_WIDTH,
                height: SCREEN_HEIGHT * 0.3,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Picker
                mode="dialog"
                selectedValue={gradYear}
                style={{
                  width: '80%',
                  height: '80%',
                }}
                onValueChange={itemValue => setGradYear(itemValue)}>
                <Picker.Item label="1980" value="1980" />
                <Picker.Item label="1981" value="1981" />
                <Picker.Item label="1982" value="1982" />
                <Picker.Item label="1983" value="1983" />
                <Picker.Item label="1984" value="1984" />
                <Picker.Item label="1985" value="1985" />
                <Picker.Item label="1986" value="1986" />
                <Picker.Item label="1987" value="1987" />
                <Picker.Item label="1988" value="1988" />
                <Picker.Item label="1989" value="1989" />
                <Picker.Item label="1990" value="1990" />
                <Picker.Item label="1991" value="1991" />
                <Picker.Item label="1992" value="1992" />
                <Picker.Item label="1993" value="1993" />
                <Picker.Item label="1994" value="1994" />
                <Picker.Item label="1995" value="1995" />
                <Picker.Item label="1996" value="1996" />
                <Picker.Item label="1997" value="1997" />
                <Picker.Item label="1998" value="1998" />
                <Picker.Item label="1999" value="1999" />
                <Picker.Item label="2000" value="2000" />
                <Picker.Item label="2001" value="2001" />
                <Picker.Item label="2002" value="2002" />
                <Picker.Item label="2003" value="2003" />
                <Picker.Item label="2004" value="2004" />
                <Picker.Item label="2005" value="2005" />
                <Picker.Item label="2006" value="2006" />
                <Picker.Item label="2007" value="2007" />
                <Picker.Item label="2008" value="2008" />
                <Picker.Item label="2009" value="2009" />
                <Picker.Item label="2010" value="2010" />
                <Picker.Item label="2011" value="2011" />
                <Picker.Item label="2012" value="2012" />
                <Picker.Item label="2013" value="2013" />
                <Picker.Item label="2014" value="2014" />
                <Picker.Item label="2015" value="2015" />
                <Picker.Item label="2016" value="2016" />
                <Picker.Item label="2017" value="2017" />
                <Picker.Item label="2018" value="2018" />
                <Picker.Item label="2019" value="2019" />
                <Picker.Item label="2020" value="2020" />
                <Picker.Item label="2021" value="2021" />
                <Picker.Item label="2022" value="2022" />
                <Picker.Item label="2023" value="2023" />
                <Picker.Item label="2024" value="2024" />
                <Picker.Item label="2025" value="2025" />
                <Picker.Item label="2026" value="2026" />
                <Picker.Item label="2027" value="2027" />
                <Picker.Item label="2028" value="2028" />
                <Picker.Item label="2029" value="2029" />
                <Picker.Item label="2030" value="2030" />
                <Picker.Item label="2031" value="2031" />
                <Picker.Item label="2032" value="2032" />
                <Picker.Item label="2033" value="2033" />
                <Picker.Item label="2034" value="2034" />
                <Picker.Item label="2035" value="2035" />
              </Picker>
            </View>
          )}
        </View>
      </Modal>
    </WorkEducationContainer>
  )
}

export default EducationModal
