import React from 'react'
import { CheckboxProps } from './Checkbox.props'
import { Box } from '../Box'
import { StyleSheet } from 'react-native'
import { ReStyleButtonContainer } from '../ButtonContainer/ButtonContainer'
import { RestyleText } from '../ReStyleText'
import { typography } from '../../theme'
import { dynamicCSS } from '../../utils/styleUtils'

const Checkbox = ({ onCheckChange, checked, title }: CheckboxProps) => {
  const handleChecked = () => {
    onCheckChange(!checked)
  }
  return (
    /* ::: title and checkbox contaiener ::: */
    <>
      <ReStyleButtonContainer
        style={styles.checkboxContainer}
        onPress={handleChecked}>
        <Box style={dynamicCSS('maxWidth', '90%')}>
          {title && (
            <RestyleText
              fontFamily={typography['poppins-medium']}
              style={styles.titleStyle}>
              {title || ''}
            </RestyleText>
          )}
        </Box>

        <Box
          bg={checked ? 'primary' : 'grey6'}
          borderColor={!checked ? 'primary' : 'grey6'}
          borderWidth={checked ? 3 : undefined}
          style={styles.checkBoxStyle}
        />
      </ReStyleButtonContainer>
      <Box height={1} backgroundColor="divider" marginVertical={'medium'} />
    </>
  )
}

export default Checkbox

const styles = StyleSheet.create({
  checkboxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 2,
  },
  checkBoxStyle: {
    justifyContent: 'center',
    alignContent: 'center',
    width: 18,
    height: 18,
    borderRadius: 18,
  },
  titleStyle: {
    fontSize: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
