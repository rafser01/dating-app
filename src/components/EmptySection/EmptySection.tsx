import React from 'react'
import { EmptySectionProps } from './EmptySection.props'
import { palette, typography } from '../../theme'
import { StyleSheet } from 'react-native'
// import { ActivityIndicator } from 'react-native'
import { RestyleText } from '../ReStyleText'
import { Box } from '../Box'
import FullWidthButton from '../../screens/Settings/components/FullWidthButton'
import GatherLogoSrc from '../../assets/icons/GatherWhite.png'
import { SCREEN_WIDTH } from '../../constants'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'

/* Font Size - iPhone 11
 * Title: 19
 * Description: 13
 */
const TITLE_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.625 : 0.8)
const DESC_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.385 : 0.495)

const EmptySection = ({
  message,
  Svg,
  Image,
  description,
}: // loading = false,
EmptySectionProps) => {
  return (
    <>
      <Box style={styles.emptySectionContainer}>
        <Box style={styles.emptySectionImgContainer}>
          {/* {loading && (
          <ActivityIndicator color={palette.primary} size={'large'} />
        )} */}

          {Image ? Image : <Svg width={100} height={100} />}
        </Box>
        <Box style={styles.EmptySectionTitleContainer}>
          <RestyleText
            fontFamily={typography['TiemposHeadline-Semibold']}
            style={styles.titleStyle}>
            {message || ''}
          </RestyleText>
          {description && (
            <RestyleText style={styles.descriptionStyle}>
              {description || ''}
            </RestyleText>
          )}
        </Box>
        <Box width={SCREEN_WIDTH * 0.885}>
          <FullWidthButton
            title="Gather+"
            subTitle="Get recommended sooner"
            imgSrc={GatherLogoSrc}
            bg="primary"
          />
        </Box>
      </Box>
    </>
  )
}

export default EmptySection

const styles = StyleSheet.create({
  emptySectionContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptySectionImgContainer: {
    padding: 1,
  },
  EmptySectionTitleContainer: {
    marginVertical: '8%',
  },
  titleStyle: {
    fontSize: TITLE_FONT_SIZE,
    textAlign: 'center',
  },
  descriptionStyle: {
    fontSize: DESC_FONT_SIZE,
    color: palette.grey14,
    textAlign: 'center',
    marginTop: 12,
  },
})
