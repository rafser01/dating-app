import React, { useState } from 'react'
import { FlatList, TextInput, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useMutation } from 'react-query'
import { useQueryClient } from 'react-query'

import { deleteUserAccount } from '../../fetchers/users'
import Checkbox from '../../components/Checkbox'
import { storage } from '../../utils/storage'
import { SURVEY_LIST } from '../../constants/survey'
import { SurveyCheckbox } from '../../types/survey-checkbox'
import { SurveyProps } from './Survey.props'
import messageHandler from '../../utils/message-handler'
import { useAuthContext } from '../../contexts/auth'
import { useRouteContext } from '../../contexts/route'
import { useSendbirdContext } from '../../contexts/senbird'
import {
  SurveyButton,
  SurveyButtonContainer,
  SurveyCenterContainer,
  SurveyContainer,
  SurveyDivider,
  SurveySubtitle,
  SurveyTitle,
  SurveyText,
} from './Survey.styled'
import { theme } from '../../theme'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'

const SurveyScreen = ({ navigation }: SurveyProps) => {
  const queryClient = useQueryClient()
  const { setCurrentUserRoute } = useRouteContext()
  const { logout } = useAuthContext()
  const { clearSendbirdContext } = useSendbirdContext()
  const [surveyList, setSurveyList] = useState<SurveyCheckbox[]>(SURVEY_LIST)
  const [other, setOther] = useState<string>('')
  const [changeState, setChangeState] = useState<boolean>(false)

  const { mutate: mutateDeleteAccount } = useMutation(
    (reasons: string[]) => deleteUserAccount(reasons),
    {
      onSuccess: async () => {
        logout()
        clearSendbirdContext()
        setCurrentUserRoute(null)
        queryClient.clear()
        await storage.clear()
        navigation.navigate('DELETE_ACCOUNT_LANDING_SCREEN')
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  const handleCheck = (checkbox: SurveyCheckbox) => {
    const list = [...surveyList]
    const index = list.findIndex(({ id }) => id === checkbox.id)
    list[index] = { ...list[index], checked: checkbox.checked }
    setSurveyList(list)
  }

  const handleDeleteAccount = async () => {
    const reasonsList = surveyList.filter((item) => item.checked)
    if (reasonsList.length > 0) {
      const reasons: string[] = reasonsList.map((item) => {
        if (item.title) {
          return item.title
        }
        return ''
      })
      if (reasons.length > 0) {
        reasons.push(other)
        await mutateDeleteAccount(reasons)
      }
    }
  }
  return (
    <SafeAreaView>
      <SurveyContainer>
        <FlatList
          ListHeaderComponent={
            <View>
              <SurveyTitle align="center">
                One quick question before you go
              </SurveyTitle>
              <SurveyCenterContainer>
                <SurveyDivider />
              </SurveyCenterContainer>
              <SurveySubtitle>Why did you delete Gather?</SurveySubtitle>
              <SurveyText>You can select multiple</SurveyText>
            </View>
          }
          data={surveyList}
          renderItem={({ item }) => {
            item.checked && item.title === 'Other' && setChangeState(true)
            !item.checked && item.title === 'Other' && setChangeState(false)
            return (
              <>
                {!changeState && item?.checked && item?.title !== 'Other' && (
                  <Checkbox
                    title={item.title}
                    checked={item.checked}
                    onCheckChange={(checked) =>
                      handleCheck({ ...item, checked: checked })
                    }
                  />
                )}
                {!changeState && !item?.checked && (
                  <Checkbox
                    title={item.title}
                    checked={item.checked}
                    onCheckChange={(checked) =>
                      handleCheck({ ...item, checked: checked })
                    }
                  />
                )}
                {item?.title === 'Other' && item.checked && (
                  <Checkbox
                    title={item.title}
                    checked={item.checked}
                    onCheckChange={(checked) =>
                      handleCheck({ ...item, checked: checked })
                    }
                  />
                )}
                {item.title === 'Other' && item.checked && (
                  <TextInput
                    value={other}
                    multiline={true}
                    textAlignVertical="auto"
                    textAlign="left"
                    onChangeText={setOther}
                    style={{
                      paddingTop: 20,
                      paddingHorizontal: 10,
                      borderColor: '#717171',
                      borderWidth: 1,
                      borderRadius: 10,
                      minHeight: 100,
                      maxHeight: SCREEN_HEIGHT * 0.25,
                      width: SCREEN_WIDTH * 0.75,
                    }}
                    selectionColor={theme.colors.primary}
                  />
                )}
              </>
            )
          }}
          keyExtractor={(item) => item.id}
          ListFooterComponent={
            <>
              <SurveyButtonContainer>
                <SurveyButton text="Submit" onPress={handleDeleteAccount} />
              </SurveyButtonContainer>
            </>
          }
        />
      </SurveyContainer>
    </SafeAreaView>
  )
}

export default SurveyScreen
