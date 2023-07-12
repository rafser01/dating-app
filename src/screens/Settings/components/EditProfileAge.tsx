import React, { useState } from 'react'
import { AgeComponent } from '../../../components/Age/age'
import { EditProfileContainer } from '../../../components/EditProfileComponents/EditProfileContainer'
import { translate } from '../../../i18n'
import { subtractYears } from '../../../utils/helper'
import { useMutation } from 'react-query'
import { TUser, TUserUpdateRequest } from '../../../fetchers/users.types'
import { updateUserProfile } from '../../../fetchers/users'
import { useDispatch } from 'react-redux'
import { AppDispatch, getUserThunk } from '../../../store'
import getAge from '../../../utils/get-age'
import { ampli } from '../../../ampli'
import { Platform } from 'react-native'

type Props = {
  onBackPress: () => void
  userAge: number
}

export const EditProfileAge: React.FC<Props> = ({ onBackPress, userAge }) => {
  const [showDatePicker, setShowDatePicker] = useState<boolean>(true)

  const [birthdate, setBirthdate] = useState(subtractYears(userAge, new Date()))
  const dispatch = useDispatch<AppDispatch>()
  const [age, setAge] = useState(userAge)
  const [valid, setValid] = useState<boolean>(true)
  const save = (value?: Date) => {
    const bDay = value || birthdate
    const iso8601 = `${bDay.getFullYear()}-${
      bDay.getMonth() + 1
    }-${bDay.getDate()}`
    mutateUpdateUserProfile({
      birth_date: iso8601,
    })
  }

  const { mutate: mutateUpdateUserProfile } = useMutation({
    mutationFn: (body: TUserUpdateRequest) => updateUserProfile({ ...body }),
    onSuccess: (response: TUser) => {
      dispatch(getUserThunk())

      const yob = response.birth_date
        ? new Date(response.birth_date).getFullYear()
        : 'unknown'
      ampli.fillDateOfBirth({ dob: response.birth_date, yob })
    },
  })
  const handleBirthdayChange = (event: { type: string }, date?: Date) => {
    if (Platform.OS == 'android' && event?.type == 'dismissed') {
      setShowDatePicker(false)
      onBackPress && onBackPress()
      return
    }
    if (event?.type == 'dismissed' && age < 18 && !date) {
      setValid(false)
      return
    }
    if (date) {
      setBirthdate(date)
      setAge(getAge(date))
      setValid(true)
    }
    if (Platform.OS == 'android' && date) {
      setShowDatePicker(false)
      save(date)
      onBackPress && onBackPress()
    }
  }
  return (
    <EditProfileContainer
      title={translate('settings.age')}
      leftIconAction={() => {
        if (age && age != userAge) save()
        onBackPress()
      }}>
      <AgeComponent
        age={age}
        birthdate={birthdate}
        handleBirthdayChange={handleBirthdayChange}
        showDatePicker={showDatePicker}
        valid={valid}
        source="post_signup"
      />
    </EditProfileContainer>
  )
}
