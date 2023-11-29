import { Image, View } from 'react-native'
import React, { useState } from 'react'
import FastImage from 'react-native-fast-image'
import { RestyleText } from '../../ReStyleText'
import { Box } from '../../Box'
import { styles } from './InARelationship.styles'
import Modal from 'react-native-modal'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { ReStyleButtonContainer } from '../../ButtonContainer/ButtonContainer'
import DeleteDecisionHero from '../../../assets/images/Settings/deleteDecisionHeroBg.png'
import { palette, typography } from '../../../theme'
import { DynamicDivider } from '../../Divider'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants'
import { dynamicCSS } from '../../../utils/styleUtils'
import closeIcon from '../../../assets/icons/x-icon.png'
import DeleteOrPause from '../DeleteOrPauseModal/DeleteOrPause'
import { CongretsExcitedModal } from '../CongretsExcitedModal/CongretsExcitedModal'

const data = [
  { id: 1, title: 'I met them on Gather', showDivider: true },
  { id: 2, title: 'I met them outside of Gather', showDivider: true },
  { id: 3, title: "Prefer not to say", showDivider: false },
]

const InARelationship = ({
  visible,
  onCloseModal,
  onDelete,
}: {
  visible: boolean
  onCloseModal: () => void
  onDelete: () => void
}) => {
  const [selected, SetSelected] = useState<number>(0)
  const [showCongretsExcitedModal, setShowCongretsExcitedModal] = useState<boolean>(false)
  return (
    <>
      <Modal
        animationIn={'slideInUp'}
        animationInTiming={400}
        animationOut={'slideOutDown'}
        animationOutTiming={200}
        backdropOpacity={0.75}
        backdropColor={palette.grey8}
        transparent={false}
        isVisible={visible}
        onBackdropPress={onCloseModal}
        style={dynamicCSS('flex', 1)}>
        <View style={styles.container}>
          <ReStyleButtonContainer style={styles.closeContainer}>
            <Image style={styles.imgStyle} source={closeIcon} />
          </ReStyleButtonContainer>

          <FastImage
            style={styles.heroImageStyle}
            source={DeleteDecisionHero}
          />
          <RestyleText
            fontFamily={typography['TiemposHeadline-Semibold']}
            style={styles.titleStyle}>
            Where did you meet them?
          </RestyleText>
          {data.map(({ id, title, showDivider }) => (
            <>
              <Box
                key={id}
                flexDirection="row"
                justifyContent="space-between"
                alignItems="center"
                paddingHorizontal={'thirty'}>
                <RestyleText
                  fontFamily={typography.poppins}
                  style={styles.descStyle}>
                  {title}
                </RestyleText>
                <TouchableOpacity
                  onPress={() => {
                    SetSelected(id)
                    setShowCongretsExcitedModal(true)
                    onCloseModal()
                  }}
                  style={
                    selected === id
                      ? styles.radioSelected
                      : styles.radioUnselect
                  }
                />
              </Box>
              {showDivider && (
                <Box
                  height={1}
                  backgroundColor="divider"
                  marginLeft={'twenty'}
                />
              )}
            </>
          ))}
          <ReStyleButtonContainer style={styles.cancel}>
            <RestyleText fontFamily={typography['poppins-semibold']}>
              Cancel
            </RestyleText>
          </ReStyleButtonContainer>
        </View>
      </Modal>
      <CongretsExcitedModal
        visible={showCongretsExcitedModal}
        onCloseModal={() => setShowCongretsExcitedModal(false)}
        onDelete={() => {
          alert('showInARelationshipModal')
        }}
      />
    </>
  )
}

export default InARelationship
