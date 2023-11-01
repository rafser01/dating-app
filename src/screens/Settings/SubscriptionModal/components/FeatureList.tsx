import { StyleSheet, Text, View, Image as RNImage, ImageSourcePropType } from 'react-native';
import React from 'react';
import { Box } from '../../../../components/Box';
import { RestyleText } from '../../../../components/ReStyleText';

type featureProps = {
    id: number;
    imgSource: ImageSourcePropType;
    title: string
}

const FeatureList: React.FC<featureProps> = ({
  id,
  imgSource,
  title,
}: featureProps): JSX.Element => {
  return (
    <Box key={id} flexDirection="row" alignItems="center" paddingVertical={'five'}>
      <RNImage source={imgSource} style={styles.imgStyle} />
      <RestyleText
        fontFamily="poppins-semibold"
        fontSize={16}
        textAlign="center"
        color='dark'
        >
        {title}
      </RestyleText>
    </Box>
  )
}

export default FeatureList

const styles = StyleSheet.create({
    imgStyle: {height: 45, width: 45, resizeMode: 'contain', marginRight:15}
})