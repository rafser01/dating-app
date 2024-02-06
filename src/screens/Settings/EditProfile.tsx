import React from 'react'
import { styles } from './Settings.styled'
import { Box } from '../../components/Box'
import { SettingsNavigator } from '../../navigation/Settings.navigator'
import { RestyleText } from '../../components/ReStyleText'
import { Platform, TouchableOpacity, View } from 'react-native'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import { dynamicSpace } from '../../utils/styleUtils'
import { typography } from '../../theme'
import { useNavigation } from '@react-navigation/native'
import { translate } from '../../i18n'

export const EditProfile = () => {
    const { user } = useSelector((state: RootState) => state.auth)
  const { openEmailSettings } = useSelector(
    (state: RootState) => state.navigationStore
  )
  const navigation = useNavigation()
    return (
        <Box
        // animationType="slide"
        // transparent={false}
        // visible={showProfileModal}
        // presentationStyle="fullScreen"
        style={styles.modal}>
        <>
          <View style={styles.modalHeader}>
            <View style={dynamicSpace(0.33).flex} />
            <View style={styles.modalFirstName}>
              <RestyleText
                fontSize={Platform.OS === 'ios' ? 21 : 20}
                textAlign="center"
                fontWeight={Platform.OS === 'ios' ? 'bold' : '100'}
                fontFamily={typography['poppins-semibold']}
                color="black">
                {user?.first_name}
              </RestyleText>
            </View>
            <TouchableOpacity
              style={styles.doneAction}
              hitSlop={{ top: 15, left: 15, bottom: 15, right: 15 }}
              onPress={() => navigation.goBack()}
              >
              <Box alignSelf="center">
                <RestyleText
                  fontFamily="Poppins-Medium"
                  fontWeight="600"
                  fontSize={15}
                  color="primary">
                  {translate('common.done')}
                </RestyleText>
              </Box>
            </TouchableOpacity>
          </View>
        </>
        {/* ::: Edit View ::: */}
        <SettingsNavigator />
      </Box>
    )
}