import React from 'react'
import { ScrollView, StyleSheet } from 'react-native'
import DiscoverProfile from '../../../components/DiscoverProfile'

import { useSelector } from 'react-redux'
import { RootState } from '../../../store'
import LinearGradient from 'react-native-linear-gradient'
import { palette } from '../../../theme'
import { dynamicCSS } from '../../../utils/styleUtils'

const SettingsProfile = () => {
  const { user } = useSelector((state: RootState) => state.auth)
  return (
    <LinearGradient
      style={dynamicCSS('flex', 1)}
      colors={[palette.white, palette.gradientBgLight, palette.gradientBg]}
      locations={[0, 0.06, 0.1]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        style={styles.container}
        showsVerticalScrollIndicator={false}>
        {user && (
          <DiscoverProfile
            hideHeartIcon={true}
            hideLikeButton={true}
            user={user}
            hideUserTitle
          />
        )}
      </ScrollView>
    </LinearGradient>
  )
}

export default SettingsProfile

const styles = StyleSheet.create({
  container: {
    marginTop: -60,
    flex: 1,
    backgroundColor: palette.transparent,
  },
  scrollContent: { justifyContent: 'center', alignItems: 'center' },
})
