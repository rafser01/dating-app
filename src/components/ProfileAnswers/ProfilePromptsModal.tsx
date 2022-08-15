import React from 'react'
import { Modal, StyleSheet } from 'react-native'
import { FlatList } from 'react-native-gesture-handler'
import { SafeAreaView } from 'react-native-safe-area-context'
import { IconButton } from 'react-native-paper'
import { useQuery } from 'react-query'

import { getPrompts } from '../../fetchers/prompts'
import { TPrompt } from '../../fetchers/prompts.types'
import Divider from '../Divider'
import Text from '../Text'
import {
  ProfilePromptModalHeader,
  ProfileAnswersModalHeaderButton,
  ProfileAnswersModalHeaderRow,
} from './ProfileAnswers.styled'
import { translate } from '../../i18n'

type Props = {
  visible: boolean
  onClose: () => void
  onSuccess: (prompt: TPrompt) => void
}

const ProfilePromptsModal = ({ visible, onClose, onSuccess }: Props) => {
  const { data: promptsData } = useQuery<TPrompt[], Error>(['Prompts'], () =>
    getPrompts()
  )
  const prompts = promptsData || []

  return (
    <Modal animationType="slide" transparent={false} visible={visible}>
      <SafeAreaView>
        <FlatList
          stickyHeaderIndices={[0]}
          ListHeaderComponent={
            <ProfilePromptModalHeader>
              <Text align="center" size={20} weight="bold">
                {translate('profileAnswers.selectAPrompt')}
              </Text>
              <ProfileAnswersModalHeaderButton style={styles.closeIconStyle}>
                <IconButton icon="close-thick" size={18} onPress={onClose} />
              </ProfileAnswersModalHeaderButton>
              <Divider mt="15px" />
            </ProfilePromptModalHeader>
          }
          data={prompts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProfileAnswersModalHeaderRow onPress={() => onSuccess(item)}>
              <Text color="font">{item.text}</Text>
            </ProfileAnswersModalHeaderRow>
          )}
        />
      </SafeAreaView>
    </Modal>
  )
}

export default ProfilePromptsModal

const styles = StyleSheet.create({
  closeIconStyle: { right: 10, top: 0 },
})
