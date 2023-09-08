import React, { useEffect } from 'react'
import { Box } from '../../../components/Box'
import { ImageBackground } from 'react-native'
import HelpYourFriendsFullScreenUri from '../../../assets/images/HelpYourFriendsFullScreen.png'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants'
import { RestyleText } from '../../../components/ReStyleText'
import { translate } from '../../../i18n'
import { dynamicCSS } from '../../../utils/styleUtils'
import RoundButton from '../../../components/RoundButton'

type Props = {
    setShowTab: (v: boolean) => void
}
export const ShareWithFriends: React.FC<Props> = ({setShowTab}) => {
    
    return (
        <Box backgroundColor='black'  >
            <ImageBackground style={{ width: SCREEN_WIDTH, height: SCREEN_HEIGHT }} source={HelpYourFriendsFullScreenUri} >
                <Box style={{ marginTop: SCREEN_HEIGHT * .53, paddingHorizontal: 25 }}>
                    <Box>
                        <RestyleText fontWeight='500' fontSize={20} color='white'>{translate('refer.doYouHaveFriendsIn', { places: "DC or Chicago" })}</RestyleText>
                    </Box>
                    <Box style={dynamicCSS('marginTop', 20)}>
                        <RestyleText fontWeight='500' letterSpacing={.8} fontSize={18} textAlign='justify' color='white'>{translate('refer.giveThemOneMonthSubscription')}</RestyleText>
                    </Box>
                    
                </Box>
            </ImageBackground>
        </Box>
    )
}