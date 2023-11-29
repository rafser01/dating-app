import React from 'react'
import Modal from "react-native-modal"
import { Box } from "../../Box"
import { ReStyleButtonContainer } from "../../ButtonContainer/ButtonContainer"
import { styles } from "./CongretsExcitedModal.styles"
import { palette, typography } from "../../../theme"
import { dynamicCSS } from "../../../utils/styleUtils"
import FastImage from 'react-native-fast-image'
import closeIcon from '../../../assets/icons/x-icon.png'
import { RestyleText } from '../../ReStyleText'
import { translate } from '../../../i18n'
import CongretsSoExcited from '../../../assets/images/Settings/congretSoExcitedHeroBg.png'
import { TouchableOpacity } from 'react-native'
import { SCREEN_HEIGHT } from '../../../constants'
import Button from '../../Button'
type Props = {
    visible: boolean
    onCloseModal: () => {}
}
export const CongretsExcitedModal: React.FC<Props> = ({ visible, onCloseModal }) => {

    return (
        <Modal
            animationIn={'slideInUp'}
            animationInTiming={400}
            animationOut={"slideOutDown"}
            animationOutTiming={200}
            backdropOpacity={0.75}
            backdropColor={palette.grey8}
            transparent={false}
            isVisible={visible}
            onBackdropPress={onCloseModal}
            style={dynamicCSS('flex', 1)}>
            <Box style={styles.container}>
                <TouchableOpacity style={styles.closeContainer}>
                    <FastImage style={styles.imgStyle} source={closeIcon} />
                </TouchableOpacity>

                <Box justifyContent='center' alignItems='center'>
                    <FastImage style={styles.CongretsExcitedHeroImage} source={CongretsSoExcited} />
                </Box>
               <Box paddingHorizontal={'thirty'}>
               <Box>
                    <RestyleText
                        fontFamily={typography['TiemposHeadline-Semibold']}
                        style={styles.titleStyle}>
                        Congrets! We are so excited
                    </RestyleText>
                </Box>
                
                <Box>
                    <RestyleText fontFamily={typography['poppins']} style={styles.descStyle}>
                        Deleting your account will permanently erase convos with your connections
                    </RestyleText>
                </Box>
                <Box>
                    <ReStyleButtonContainer backgroundColor='primary' style={styles.buttonContainer}>
                        <RestyleText fontFamily={typography['poppins-semibold']} color='white'> Delete my account </RestyleText>
                    </ReStyleButtonContainer>
                </Box>
               </Box>

            </Box>
            <ReStyleButtonContainer onPress={onCloseModal} style={styles.cancel}>
                <RestyleText fontFamily={typography['poppins-semibold']}>
                    Cancel
                </RestyleText>
            </ReStyleButtonContainer>
        </Modal>
    )
}