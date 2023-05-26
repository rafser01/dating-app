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

type Props = {
  onBackPress: () => void
  userAge: number
}

export const EditProfileAge: React.FC<Props> = ({ onBackPress, userAge }) => {
  const [showDatePicker] = useState<boolean>(true)

  const [birthdate, setBirthdate] = useState(subtractYears(userAge, new Date()))
  const dispatch = useDispatch<AppDispatch>()
  const [age, setAge] = useState(userAge)
  const [valid, setValid] = useState<boolean>(true)
  const save = () => {
    const iso8601 = `${birthdate.getFullYear()}-${
      birthdate.getMonth() + 1
    }-${birthdate.getDate()}`
    mutateUpdateUserProfile({
      birth_date: iso8601,
    })
  }
  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
      }),
    {
      onSuccess: (response: TUser) => {
        dispatch(getUserThunk())

        const yob = response.birth_date
          ? new Date(response.birth_date).getFullYear()
          : 'unknown'
        ampli.fillDateOfBirth({ dob: response.birth_date, yob })
      },
    }
  )
  const handleBirthdayChange = (event: { type: string }, date?: Date) => {
    if (event?.type == 'dismissed' && age < 18 && !date) {
      setValid(false)
      return
    }
    if (date) {
      setBirthdate(date)
      setAge(getAge(date))
      setValid(true)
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
