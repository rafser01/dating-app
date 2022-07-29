import styled from 'styled-components/native'
import Text from '../Text'
import { theme } from '../../theme'
import { StyleSheet } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'

export const WorkEducationContainer = styled.TouchableOpacity<{
  valid: boolean
}>`
  position: relative;
  margin: 7px 0px 7px 0px;
  padding: 10px;
  background-color: white;
  border-style: ${({ valid }) => (valid ? 'solid' : 'solid')};
  border-radius: 10px;
  border-width: ${({ valid }) => (valid ? '0.75px' : '2px')};
  border-color: ${({ theme }) => theme.colors.divider};
  min-height: 50px;
`

export const WorkEducationContainerText = styled(Text)<{ valid?: boolean }>`
  font-style: normal;
  color: ${({ valid }) => (valid ? '#000' : theme.colors.disabled)};
  font-size: ${({ valid }) => (valid ? '18px' : '16px')};
`

export const IconRightButton = styled.Image`
  width: 16px;
  height: 16px;
  resize-mode: contain;
`

export const styles = StyleSheet.create({
  educationGroup: {
    height: 40,
    width: SCREEN_WIDTH * 0.9,
    marginHorizontal: SCREEN_WIDTH * 0.05,
    backgroundColor: theme.colors.white,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginVertical: 20,
    justifyContent: 'center',
  },
  rowCenter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowSpaceBetween: { flexDirection: 'row', justifyContent: 'space-between' },
  addEducation: {
    color: theme.colors.black,
    fontWeight: 'bold',
    fontSize: 16,
    alignSelf: 'center',
  },
  addContainer: {
    height: 40,
    width: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  addText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  educationGroupContainer: {
    flex: 1,
    backgroundColor: theme.colors.white4,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textInputStyle: {
    fontSize: 16,
    color: theme.colors.black,
  },
  gradYearContainerStyle: {
    height: 40,
    width: SCREEN_WIDTH * 0.9,
    marginHorizontal: SCREEN_WIDTH * 0.05,
    backgroundColor: theme.colors.white,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  pickerContainer: {
    backgroundColor: theme.colors.white,
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradYearText: {
    fontSize: 16,
  },
  addJobStyle: {
    color: theme.colors.black,
    fontWeight: 'bold',
    fontSize: 16,
    alignSelf: 'center',
  },
  yourTitleContainer: {
    flex: 1,
    backgroundColor: theme.colors.white4,
  },
  yourTitleTextInput: {
    height: 40,
    width: SCREEN_WIDTH * 0.9,
    marginHorizontal: SCREEN_WIDTH * 0.05,
    backgroundColor: theme.colors.white,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    color: theme.colors.black,
    fontSize: 16,
    marginVertical: 20,
  },
  companyTextInput: {
    height: 40,
    width: SCREEN_WIDTH * 0.9,
    marginHorizontal: SCREEN_WIDTH * 0.05,
    backgroundColor: theme.colors.white,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    color: theme.colors.black,
    fontSize: 16,
  },
})
