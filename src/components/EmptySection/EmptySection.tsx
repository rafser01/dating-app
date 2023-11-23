import React from 'react'
import { EmptySectionProps } from './EmptySection.props'
import {
  EmptySectionContainer,
  EmptySectionImageContainer,
  EmptySectionMessageContainer,
} from './EmptySection.styled'
import Text from '../Text/Text'
import { palette } from '../../theme'
import { ActivityIndicator, StyleSheet } from 'react-native'

const EmptySection = ({
  message,
  Svg,
  Image,
  description,
  loading = false,
}: EmptySectionProps) => {
  return (
    <EmptySectionContainer>
      <EmptySectionImageContainer>
        {loading && (
          <ActivityIndicator color={palette.primary} size={'large'} />
        )}

        {Image ? Image : <Svg width={100} height={100} />}
      </EmptySectionImageContainer>
      <EmptySectionMessageContainer>
        <Text size={20} weight="700" align={'center'}>
          {message}
        </Text>
        {description && (
          <Text
            size={16}
            style={styles.descriptionText}
            weight="400"
            color={palette.grey}
            align={'center'}>
            {description}
          </Text>
        )}
      </EmptySectionMessageContainer>
    </EmptySectionContainer>
  )
}

export default EmptySection

const styles = StyleSheet.create({
  descriptionText: { marginTop: 12 },
})
