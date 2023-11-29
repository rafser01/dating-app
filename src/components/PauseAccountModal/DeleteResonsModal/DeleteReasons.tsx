import { Image, View } from 'react-native'
import React, { useState } from 'react'
import FastImage from 'react-native-fast-image'
import { RestyleText } from '../../ReStyleText'
import { Box } from '../../Box'
import { styles } from './DeleteReasons.styled'
import Modal from 'react-native-modal'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { ReStyleButtonContainer } from '../../ButtonContainer/ButtonContainer'
import DeleteDecisionHero from '../../../assets/images/Settings/deleteDecisionHeroBg.png'
import { palette, typography } from '../../../theme'
import { DynamicDivider } from '../../Divider'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants'
import { dynamicCSS } from '../../../utils/styleUtils'
import closeIcon from '../../../assets/icons/x-icon.png'
import { translate } from '../../../i18n'
import InARelationship from '../InARelationshipModal/InARelationship'

const data = [
  { id: 1, title: 'I met someone', showDivider: true },
  { id: 2, title: 'I need a break from dating apps', showDivider: true },
  { id: 3, title: "I'm not happy with my Gather experience ", showDivider: true },
  { id: 4, title: 'Prefer not to say', showDivider: false },
]

type Props = {
  setVisibleOfDelteOrPauseDecision: ( ) => void
  visible: boolean
  onCloseModal: () => void
  onDelete: () => void
}
const DeleteReasons: React.FC<Props> = ({
  visible,
  onCloseModal,
  onDelete,
  setVisibleOfDelteOrPauseDecision
}) => {
  const [selected, SetSelected] = useState<number>(null)
  const [showInARelationshipModal, setShowInARelationshipModal] = useState<boolean>(false)
  const [showDeleteOrPauseModal,setShowDeleteOrPauseModal] = useState<boolean>(false)
  return (
    <>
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
        <View style={styles.container}>
          <ReStyleButtonContainer style={styles.closeContainer}>
            <Image style={styles.imgStyle} source={closeIcon} />
          </ReStyleButtonContainer>

        <FastImage style={styles.heroImageStyle} source={DeleteDecisionHero} />
        <Box paddingHorizontal={'thirty'}>
        <RestyleText
          fontFamily={typography['TiemposHeadline-Semibold']}
          style={styles.titleStyle}>
          {translate("settings.whyAreYouLeaving")}
        </RestyleText>
        {data.map(({ id, title, showDivider }, index) => (
          <>
            <Box
              key={id}
              flexDirection="row"
              justifyContent="space-between"
              alignItems="center"
              >
              <RestyleText
                fontFamily={typography.poppins}
                style={styles.descStyle}>
                {title}
              </RestyleText>
              <TouchableOpacity
                onPress={() => {
                  if(index > 0){
                    setVisibleOfDelteOrPauseDecision(true)
                    onCloseModal()
                  }
                  if(index==0){
                    setShowInARelationshipModal(true)
                    onCloseModal()
                  } 
                }}
                style={false ? styles.radioSelected : styles.radioUnselect}
              />
            </Box>
            {showDivider && (
              <Box height={1} backgroundColor="divider" marginLeft={'twenty'} />
            )}
          </>
        ))}
        </Box>
        
      </View>
        <ReStyleButtonContainer style={styles.cancel}>
            <RestyleText fontFamily={typography['poppins-semibold']}>
              Cancel
            </RestyleText>
          </ReStyleButtonContainer>
        </Modal>
      {/* <InARelationship /> */}
      <InARelationship 
        visible={showInARelationshipModal}
        onCloseModal={() => setShowInARelationshipModal(false)}
        onDelete={() => {alert('showInARelationshipModal') }}
        />
    </>
    
  )
}

export default DeleteReasons
