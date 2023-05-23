import React, { useState } from "react"
import { AgeComponent } from "../../../components/Age/age"
import { Box } from "../../../components/Box"
import { EditProfileContainer } from "../../../components/EditProfileComponents/EditProfileContainer"
import { translate } from "../../../i18n"
import { subtractYears } from "../../../utils/helper"
import { DEFAULT_AGE } from "../../../constants"
import { useMutation } from "react-query"
import { TUser, TUserUpdateRequest } from "../../../fetchers/users.types"
import { updateUserProfile } from "../../../fetchers/users"
import { useDispatch } from "react-redux"
import { AppDispatch, getUserThunk } from "../../../store"
import getAge from "../../../utils/get-age"

type Props = {
    onBackPress: () => void
}

export const EditProfileAge: React.FC<Props> = ({onBackPress}) => {
    const [showDatePicker, ] = useState<boolean>(true)

    const [birthdate, setBirthdate] = useState(
        subtractYears(DEFAULT_AGE, new Date())
    )
    const dispatch = useDispatch<AppDispatch>()
    const [age, setAge] = useState(DEFAULT_AGE)
    const [valid, setValid] = useState<boolean>(true)
    const save = async () => {
        const iso8601 = `${birthdate.getFullYear()}-${
          birthdate.getMonth() + 1
        }-${birthdate.getDate()}`
        await mutateUpdateUserProfile({
          birth_date: iso8601,
        })
      }
      const {
        mutate: mutateUpdateUserProfile,
        // isLoading: loadingUpdateUserProfile,
      } = useMutation(
        (body: TUserUpdateRequest) =>
          updateUserProfile({
            ...body,
          }),
        {
          onSuccess: (response: TUser) => {
            dispatch(getUserThunk)
            const yob = response.birth_date
              ? new Date(response.birth_date).getFullYear()
              : 'unknown'
            // ampli.identify(undefined, { dob: response.birth_date, yob })
            // ampli.fillDateOfBirth({ dob: response.birth_date, yob })
    
           
          },
        }
      )
      const handleBirthdayChange = (event: { type: string }, date?: Date) => {
        if (event?.type == 'dismissed' && age < 18 && !date) {
        //   setShowDatePicker(false)
          setValid(false)
          return
        }
        if (event?.type == 'dismissed') {
        //   setShowDatePicker(false)
          return
        }
        if (date) {
        //   setShowDatePicker(false)
          setBirthdate(date)
          setAge(getAge(date))
          setValid(true)
        }
      }
    return (
        <EditProfileContainer title={translate('settings.age')} leftIconAction={() => {
            onBackPress()
        }}>
            <AgeComponent age={age} birthdate={birthdate}  handleBirthdayChange={handleBirthdayChange} showDatePicker={showDatePicker} 
                valid={valid} 
            />
        </EditProfileContainer>
    )
}