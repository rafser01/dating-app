import React from 'react'
import { Image as RNImage, StyleSheet } from 'react-native'
import { useSelector } from 'react-redux'
import { RootState } from '../../../store'
import { getAvatarImage, getAvatarUrl } from '../../../utils/media'
import { palette } from '../../../theme'

export const AvatarImage = ()=> {
    const { user } = useSelector((state: RootState) => state.auth)
    const avatarImage = getAvatarImage(user)
    return (
        <RNImage
                  source={{ uri: getAvatarUrl(avatarImage, 25) }}
                  style={styles.profileStyle}
                />
    )
}

const styles = StyleSheet.create({
    profileStyle: {
        position: 'relative',
        height: '98%',
        width: '98%',
        borderRadius: 25,
        borderColor: palette.black,
        borderWidth: 1.5,
      },
})