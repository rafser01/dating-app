import { Platform } from 'react-native'
import { Fonts } from './types'

/**
 * Just the font names.
 *
 * The various styles of fonts are defined in the <Text /> component.
 */
export const typography: Record<Fonts, string> = {
  alata: 'Alata-Regular',
  nats: 'NATS-Regular',
  aclonica: 'Aclonica-Regular',
  system: 'System',
  helvetica: 'HelveticaNeue-Regular',
  helveticaBold: 'HelveticaNeue-Bold',
  helveticaItalic: 'HelveticaNeue-Italic',
  times: 'Times-Regular',
  timesBold: 'Times-Bold',
  sourceSerif4:
    Platform.OS == 'ios' ? 'Source Serif 4' : 'SourceSerif4_18pt-Regular',
  poppins: Platform.OS == 'ios' ? 'Poppins' : 'Poppins-Regular',
  'poppins-medium': 'Poppins-Medium',
  'poppins-semibold': 'Poppins-SemiBold',
  'poppins-bold': 'Poppins-Bold',
  'SourceSerif4_36pt-Bold': 'SourceSerif4_36pt-Bold',
  'SourceSerif4_18pt-Bold': 'SourceSerif4_18pt-Bold',
  'SourceSerif4_18pt-SemiBold': 'SourceSerif4_18pt-SemiBold',
  'SourceSerif4-Semibold': 'SourceSerif4-Semibold',
  'TiemposHeadline-Regular': 'TiemposHeadline-Regular',
  'TiemposHeadline-Semibold': 'TiemposHeadline-Semibold',
  'TiemposHeadline-Medium': 'TiemposHeadline-Medium',
  'TiemposHeadline-Bold': 'TiemposHeadline-Bold',
  Goulong: 'Goulong',
  GoulongBold: 'GoulongBold',
}
