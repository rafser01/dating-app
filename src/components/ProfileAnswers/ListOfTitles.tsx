import React, { useState } from 'react'
import { FlatList, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { IconButton } from 'react-native-paper'
import { useQuery } from 'react-query'

import { getPrompts } from '../../fetchers/prompts'
import { TPrompt } from '../../fetchers/prompts.types'
import Divider from '../Divider'
import Text from '../Text'
import {
  ProfileAnswersModalHeaderButton,
  ProfileAnswersModalHeaderRow,
} from './ProfileAnswers.styled'
import { translate } from '../../i18n'
import { palette, theme } from '../../theme'
import { testAutomationIds } from '../../constants/testConfig'
import { typography } from '@shopify/restyle'
import { Box } from '../Box'
import { dynamicCSS } from '../../utils/styleUtils'

type Props = {
  onClose: () => void
  onSuccess: (prompt: TPrompt) => void
}

// temp data -=-=-= this data should be from backend -=-=-=-
const tagData = [
  
  {id: 0, tag: "My Faith"},
  {id: 1, tag: "genaral proposal"},
  {id: 2, tag: "Story"},
  {id: 3, tag: "Happy"},
  {id: 4, tag: "About me"},
]

export const ListOfTitle: React.FC<Props> = ({ onClose, onSuccess }) => {
  const { data: promptsData } = useQuery<TPrompt[], Error>({
    queryKey: ['Prompts'],
    queryFn: () => getPrompts(),
  })
  const prompts = promptsData || []

  const [selectedTag, setSelectedTag] = useState(null);
  const [viewAll, setViewAll] = useState<boolean>(false);

  const handleTagPress = (tag) => {
    setSelectedTag(tag)
    // console.log(`Pressed tag: ${tag}`);
  };
  return (
    <SafeAreaView>
      <FlatList
        testID={testAutomationIds.testProfilePromtModalFlatList}
        style={styles.container}
        stickyHeaderIndices={[0]}
        ListHeaderComponent={
          <Box bg="white">
            <Box
              flexDirection="row"
              alignItems="center"
              justifyContent="space-between"
              marginHorizontal={'large'}>
              <TouchableOpacity onPress={() => setViewAll(true)}>
                <Text
                  size={13}
                  color={
                    viewAll ? theme.colors.darkenPrimary : theme.colors.primary
                  }
                  font="poppins-semibold"
                  align="left">
                  {translate('common.viewAll')}
                </Text>
              </TouchableOpacity>
              <Text
                size={15}
                weight="bold"
                font="poppins-semibold"
                align="center">
                {translate('profileAnswers.selectAPrompt')}
              </Text>

              <IconButton
                icon="close-thick"
                size={18}
                onPress={onClose}
                style={styles.closeIconStyle}
              />
            </Box>
            <ScrollView
              showsHorizontalScrollIndicator={false}
              horizontal={true}
              style={[
                dynamicCSS('marginTop', 5),
                dynamicCSS('marginHorizontal', 10),
              ]}>
              {tagData.map(({ id, tag }) => (
                <TouchableOpacity
                  onPress={() => handleTagPress(tag)}
                  key={id}
                  style={[
                    dynamicCSS('marginHorizontal', 5),
                    dynamicCSS('borderRadius', 26),
                    selectedTag === tag
                      ? { backgroundColor: theme.colors.primary }
                      : { backgroundColor: theme.colors.white },
                  ]}>
                  <Box
                    flexDirection="row"
                    paddingVertical={'five'}
                    paddingHorizontal={'medium'}
                    borderColor={'grey6'}
                    borderWidth={1}
                    borderRadius={26}
                    alignItems="center"
                    justifyContent="center">
                    {selectedTag === tag ? (
                      <IconButton
                        icon={require('../../assets/icons/Tick.png')}
                        size={13}
                        centered={true}
                        color={palette.white}
                        style={[
                          dynamicCSS('margin', 0),
                          dynamicCSS('left', -5),
                        ]}
                      />
                    ) : null}
                    <Text
                      color={
                        selectedTag === tag
                          ? theme.colors.white
                          : theme.colors.primary
                      }
                      size={14}
                      font="poppins-medium">
                      {tag}
                    </Text>
                  </Box>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <Divider mt="15px" />
          </Box>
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
  )
}

const styles = StyleSheet.create({
  closeIconStyle: { right: -10, top: 0 },
  container: { marginTop: 60 },
  
})
