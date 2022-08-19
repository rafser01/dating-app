import React, { useState } from 'react'
import { FlatList, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import Checkbox from '../../components/Checkbox'

import { SURVEY_LIST } from '../../constants/survey'
import { SurveyCheckbox } from '../../types/survey-checkbox'
import { SurveyProps } from './Survey.props'
import {
  SurveyButton,
  SurveyButtonContainer,
  SurveyCenterContainer,
  SurveyContainer,
  SurveyDivider,
  SurveySubtitle,
  SurveyTitle,
  SurveyText,
  SurveyTextInput,
} from './Survey.styled'
import { theme } from '../../theme'
import { translate } from '../../i18n'

const SurveyScreen = ({ navigation }: SurveyProps) => {
  const [surveyList, setSurveyList] = useState<SurveyCheckbox[]>(SURVEY_LIST)
  const [other, setOther] = useState<string>('')
  const [changeState, setChangeState] = useState<boolean>(false)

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
        navigation.navigate('DELETE_ACCOUNT_LANDING_SCREEN', {
          reasons,
        })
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
                {translate('survey.oneQuickQuestion')}
              </SurveyTitle>
              <SurveyCenterContainer>
                <SurveyDivider />
              </SurveyCenterContainer>
              <SurveySubtitle>
                {translate('survey.whyDidYouDelete')}
              </SurveySubtitle>
              <SurveyText>{translate('survey.selectMultiple')}</SurveyText>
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
                  <SurveyTextInput
                    value={other}
                    multiline={true}
                    textAlignVertical="auto"
                    textAlign="left"
                    onChangeText={setOther}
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
