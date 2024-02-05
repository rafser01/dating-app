import React, { useEffect } from 'react'
import { StyleSheet } from 'react-native'
import * as Notifications from 'expo-notifications'

import { RestyleText } from '../../../components/ReStyleText'
import { Box } from '../../../components/Box'
import { getCounters } from '../../../fetchers/users'
import { useQuery } from 'react-query'
import { TCounters } from '../../../fetchers/users.types'
import { SCREEN_HEIGHT } from '../../../constants'
import { palette, typography } from '../../../theme'
type Props = {
    type: 'likes' | 'matches'
}
export const Badge: React.FC<Props> = ({ type }) => {
    const { data: countersData } = useQuery<TCounters, Error>({
        queryKey: ['Counters'],
        queryFn: () => getCounters(),
    })
      useEffect(() => {
    if (!countersData) return
    const likes = countersData?.number_likes
    const matches = countersData?.number_matches
    const total = likes + matches
    if (total > 0) {
      Notifications.setBadgeCountAsync(total)
    }
  }, [countersData?.number_likes, countersData?.number_matches])
    if (type == 'likes') {
        if (!!countersData?.number_likes && countersData?.number_likes > 0) {
            return (<Box flexDirection="row" style={styles.countContainer}>
                <RestyleText color="white" style={styles.countText}>
                    {countersData?.number_likes}
                </RestyleText>
            </Box>)
        } else {
            return null
        }

    } else if(type == 'matches'){
        if(!!countersData?.number_matches &&
            countersData?.number_matches > 0 ){
            return (<Box flexDirection="row" style={styles.countContainer}>
        <RestyleText color="white" style={styles.countText}>
            {countersData?.number_matches}
        </RestyleText>
    </Box>)
        } else {
            return null
        }
    } else {
        return null
    }

    return (<Box flexDirection="row" style={styles.countContainer}>
        <RestyleText color="white" style={styles.countText}>
            {type == 'likes' ? countersData?.number_likes : countersData?.number_matches}
        </RestyleText>
    </Box>)
}

const styles = StyleSheet.create({
    countContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
        position: 'relative',
        height: 18,
        width: 18,
        marginLeft: -5,
        borderRadius: 10,
        bottom: SCREEN_HEIGHT * 0.01,
        backgroundColor: palette.activeLink,
    },
    countText: {
        fontFamily: typography['poppins-bold'],
        fontSize: 9,
    },
})