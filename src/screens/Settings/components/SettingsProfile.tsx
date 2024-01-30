import React, { useEffect, useState } from 'react'

import DiscoverProfile from '../../../components/DiscoverProfile'

import { useSelector } from 'react-redux'
import { RootState } from '../../../store'
import LinearGradient from 'react-native-linear-gradient'
import { palette } from '../../../theme'
import { dynamicCSS } from '../../../utils/styleUtils'
import { getUserQuotes } from '../../../fetchers/user_quotes'
import { TUser } from '../../../fetchers/users.types'
import { useQuery } from 'react-query'
import { TUserQuote } from '../../../fetchers/user_quotes.types'
import { FullScreenLoader } from '../../../components/Loader/FullScreenLoader'

const SettingsProfile = () => {
  const { user: authUser } = useSelector((state: RootState) => state.auth)
  const [user, setUser] = useState<TUser>()
  const { data: userQuotesData, isLoading } = useQuery<TUserQuote[], Error>({
    queryKey: [`UserQuotes${authUser?.id}`],
    queryFn: () => getUserQuotes(authUser?.id),
    enabled: !authUser,
  })

  useEffect(() => {
    if (authUser) {
      if (userQuotesData) {
        setUser({ ...authUser, quotes: userQuotesData })
      }
    }
  }, [authUser, userQuotesData, isLoading])

  if (isLoading) {
    return <FullScreenLoader />
  }
  return (
    <LinearGradient
      style={dynamicCSS('flex', 1)}
      colors={[palette.white, palette.gradientBgLight, palette.gradientBg]}
      locations={[0, 0.06, 0.1]}>
      {/* <ScrollView
        contentContainerStyle={styles.scrollContent}
        style={styles.container}
        showsVerticalScrollIndicator={false}>
        {user && ( */}
      <DiscoverProfile
        hideHeartIcon={true}
        hideLikeButton={true}
        user={user}
        hideUserTitle
      />
      {/* )}
      </ScrollView> */}
    </LinearGradient>
  )
}

export default SettingsProfile
