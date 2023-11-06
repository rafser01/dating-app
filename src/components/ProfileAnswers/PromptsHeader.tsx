import React, { useEffect } from 'react'
import { Box } from '../Box'
import { profileAnswerStyle } from './ProfileAnswers.style'
import { SafeAreaView, TouchableOpacity } from 'react-native'
import { dynamicCSS } from '../../utils/styleUtils'
import { RestyleText } from '../ReStyleText'
import { typography } from '../../theme'
import { translate } from '../../i18n'
import { IS_IOS } from '../../constants/breakpoint'
import { IconButton } from 'react-native-paper'
import { useDispatch } from 'react-redux'
import { AppDispatch, RootState } from '../../store'
import {
  updateCategoryButton,
  updateIsViewOrBrowse,
} from '../../store/signup/Signup.slice'
import { useSelector } from 'react-redux'
type Props = {
  onClose: () => void
  showHideCategory: (v: boolean) => void
}
export const PromptsHeader: React.FC<Props> = ({
  onClose,
  showHideCategory,
}) => {
  const { promptCategories, isViewAllEnabled, selectedCategoryButton } =
    useSelector((state: RootState) => state.signupStore)
  const dispatch = useDispatch<AppDispatch>()

  const handleViewAllOrBrowse = () => {
    showHideCategory(!isViewAllEnabled)
    dispatch(updateIsViewOrBrowse(!isViewAllEnabled))
  }
  useEffect(() => {
    if (!selectedCategoryButton && promptCategories?.length) {
      dispatch(updateCategoryButton(promptCategories[0]))
    }
  }, [promptCategories])
  return (
    <SafeAreaView>
      <Box
        style={profileAnswerStyle.categoryGroup}
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
        paddingBottom={'five'}>
        <TouchableOpacity
          style={dynamicCSS('width', '33%')}
          onPress={() => handleViewAllOrBrowse()}>
          <RestyleText
            fontSize={14}
            color={'primary'}
            fontFamily={typography['poppins-semibold']}>
            {isViewAllEnabled
              ? translate('profileAnswers.browse')
              : translate('common.viewAll')}
          </RestyleText>
        </TouchableOpacity>
        <Box
          justifyContent="center"
          alignItems="center"
          style={dynamicCSS('width', '33%')}>
          <RestyleText
            fontSize={17}
            fontFamily="poppins-semibold"
            fontWeight={IS_IOS ? '600' : '700'}>
            {translate('profileAnswers.prompts')}
          </RestyleText>
        </Box>

        <Box
          style={dynamicCSS('width', '33%')}
          alignItems="flex-end"
          justifyContent="flex-end">
          <IconButton
            icon="close-thick"
            size={18}
            onPress={() => {
              onClose()
              promptCategories &&
                dispatch(updateCategoryButton(promptCategories[0]))
              dispatch(updateIsViewOrBrowse(false))
            }}
            style={profileAnswerStyle.closeIconStyle}
          />
        </Box>
      </Box>
    </SafeAreaView>
  )
}
