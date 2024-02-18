import React from 'react'
import { Image } from 'react-native'
import FastImage from 'react-native-fast-image'
import { RestyleText } from '../../ReStyleText'
import { Box } from '../../Box'
import { styles } from './DeleteReasons.styled'
import Modal from 'react-native-modal'
import { ReStyleButtonContainer } from '../../ButtonContainer/ButtonContainer'
import DeleteDecisionHero from '../../../assets/images/Settings/deleteDecisionHeroBg.png'
import { palette, typography } from '../../../theme'

import { dynamicCSS } from '../../../utils/styleUtils'
import closeIcon from '../../../assets/icons/x-icon.png'
import { translate } from '../../../i18n'
import { DELETE_REASON } from '../../AccountModal/AccountModal.props'

const data = [
  { id: 1, title: 'I met someone', showDivider: true },
  { id: 2, title: 'I need a break from dating apps', showDivider: true },
  {
    id: 3,
    title: "I'm not happy with my Gather experience ",
    showDivider: true,
  },
  { id: 4, title: 'Prefer not to say', showDivider: false },
]

type Props = {
  setVisibleOfDelteOrPauseDecision: () => void
  visible: boolean
  onCloseModal: () => void
  setShowInARelationshipModal: () => void
  setDeleteReason: (v: DELETE_REASON) => void
}

const HIT_SLOP = {
  bottom: 20,
  right: 20,
  top: 20,
  left: 20,
}

const DeleteReasons: React.FC<Props> = ({
  visible,
  onCloseModal,

  setVisibleOfDelteOrPauseDecision,
  setShowInARelationshipModal,
  setDeleteReason,
}) => {
  return (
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
      <Box paddingVertical={'large'} style={styles.container}>
        <ReStyleButtonContainer
          hitSlop={HIT_SLOP}
          onPress={onCloseModal}
          style={styles.closeContainer}>
          <Image style={styles.imgStyle} source={closeIcon} />
        </ReStyleButtonContainer>
        <FastImage style={styles.heroImageStyle} source={DeleteDecisionHero} />
        <Box paddingHorizontal={'thirty'}>
          <RestyleText
            fontFamily={typography['TiemposHeadline-Semibold']}
            style={styles.titleStyle}>
            {translate('settings.whyAreYouLeaving')}
          </RestyleText>
          {data.map(({ id, title, showDivider }, index) => (
            <Box key={id}>
              <ReStyleButtonContainer
                onPress={() => {
                  let reason: DELETE_REASON = 'met_someone'
                  switch (index) {
                    case 0:
                      break
                    case 1:
                      reason = 'need_break'
                      break
                    case 2:
                      reason = 'not_happy_with_gather'
                      break
                    default:
                      reason = 'prefer_not_to_say'
                      break
                  }
                  setDeleteReason(reason)
                  if (index > 0) {
                    onCloseModal()
                    setVisibleOfDelteOrPauseDecision(true)
                  } else {
                    onCloseModal()
                    setShowInARelationshipModal(true)
                  }
                }}
                style={styles.itemContainer}>
                <RestyleText
                  fontFamily={typography.poppins}
                  style={styles.descStyle}>
                  {title || ''}
                </RestyleText>
                <Box
                  style={styles.radioUnselect} //false ? styles.radioSelected :
                />
              </ReStyleButtonContainer>
              {showDivider && (
                <Box
                  height={1}
                  backgroundColor="divider"
                  marginLeft={'twenty'}
                />
              )}
            </Box>
          ))}
        </Box>
      </Box>
      <ReStyleButtonContainer onPress={onCloseModal} style={styles.cancel}>
        <RestyleText
          fontFamily={typography['poppins-semibold']}
          style={styles.cancelStyle}>
          {translate('common.cancel')}
        </RestyleText>
      </ReStyleButtonContainer>
    </Modal>
  )
}

export default DeleteReasons
