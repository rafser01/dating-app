import React, { useEffect, useState } from 'react'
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
import { formatDOBto_iso8601 } from '../../../utils/SettingsUtils'

type Props = {
  onBackPress: () => void
  userAge: number
  showError: (error) => void
}

export const EditProfileAge: React.FC<Props> = ({
  onBackPress,
  userAge,
  showError,
}) => {
  const [showDatePicker] = useState<boolean>(true)

  const [birthdate, setBirthdate] = useState(subtractYears(userAge, new Date()))
  const dispatch = useDispatch<AppDispatch>()
  const [age, setAge] = useState(userAge)
  const [valid, setValid] = useState<boolean>(true)
  const save = () => {
    const iso8601 = formatDOBto_iso8601(birthdate)
    mutateUpdateUserProfile({
      birth_date: iso8601,
    })
  }
  useEffect(() => {
    console.log(error, status)
    if (error) {
      showError(error)
    }
  }, [error, status])
  const {
    mutate: mutateUpdateUserProfile,
    isError,
    error,
    status,
  } = useMutation(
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
      onError: (error) => {
        console.log('----- ', error)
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
        onBackPress(error)
      }}>
      <AgeComponent
        age={age}
        birthdate={birthdate}
        handleBirthdayChange={handleBirthdayChange}
        showDatePicker={showDatePicker}
        valid={valid}
        source="post_signup"
        hasError={isError}
      />
    </EditProfileContainer>
  )
}
