import React, { Dispatch, SetStateAction } from 'react'
import { Picker } from '@react-native-picker/picker'
import { StyleSheet } from 'react-native'

interface PropsType {
  gradYear: string | undefined
  setGradYear: Dispatch<SetStateAction<string | undefined>>
}

const PickerItem = ({ gradYear, setGradYear }: PropsType) => {
  return (
    <Picker
      mode="dialog"
      selectedValue={gradYear}
      style={styles.pickerContainer}
      onValueChange={(itemValue) => setGradYear(itemValue)}>
      <Picker.Item label="1980" value="1980" />
      <Picker.Item label="1981" value="1981" />
      <Picker.Item label="1982" value="1982" />
      <Picker.Item label="1983" value="1983" />
      <Picker.Item label="1984" value="1984" />
      <Picker.Item label="1985" value="1985" />
      <Picker.Item label="1986" value="1986" />
      <Picker.Item label="1987" value="1987" />
      <Picker.Item label="1988" value="1988" />
      <Picker.Item label="1989" value="1989" />
      <Picker.Item label="1990" value="1990" />
      <Picker.Item label="1991" value="1991" />
      <Picker.Item label="1992" value="1992" />
      <Picker.Item label="1993" value="1993" />
      <Picker.Item label="1994" value="1994" />
      <Picker.Item label="1995" value="1995" />
      <Picker.Item label="1996" value="1996" />
      <Picker.Item label="1997" value="1997" />
      <Picker.Item label="1998" value="1998" />
      <Picker.Item label="1999" value="1999" />
      <Picker.Item label="2000" value="2000" />
      <Picker.Item label="2001" value="2001" />
      <Picker.Item label="2002" value="2002" />
      <Picker.Item label="2003" value="2003" />
      <Picker.Item label="2004" value="2004" />
      <Picker.Item label="2005" value="2005" />
      <Picker.Item label="2006" value="2006" />
      <Picker.Item label="2007" value="2007" />
      <Picker.Item label="2008" value="2008" />
      <Picker.Item label="2009" value="2009" />
      <Picker.Item label="2010" value="2010" />
      <Picker.Item label="2011" value="2011" />
      <Picker.Item label="2012" value="2012" />
      <Picker.Item label="2013" value="2013" />
      <Picker.Item label="2014" value="2014" />
      <Picker.Item label="2015" value="2015" />
      <Picker.Item label="2016" value="2016" />
      <Picker.Item label="2017" value="2017" />
      <Picker.Item label="2018" value="2018" />
      <Picker.Item label="2019" value="2019" />
      <Picker.Item label="2020" value="2020" />
      <Picker.Item label="2021" value="2021" />
      <Picker.Item label="2022" value="2022" />
      <Picker.Item label="2023" value="2023" />
      <Picker.Item label="2024" value="2024" />
      <Picker.Item label="2025" value="2025" />
      <Picker.Item label="2026" value="2026" />
      <Picker.Item label="2027" value="2027" />
      <Picker.Item label="2028" value="2028" />
      <Picker.Item label="2029" value="2029" />
      <Picker.Item label="2030" value="2030" />
      <Picker.Item label="2031" value="2031" />
      <Picker.Item label="2032" value="2032" />
      <Picker.Item label="2033" value="2033" />
      <Picker.Item label="2034" value="2034" />
      <Picker.Item label="2035" value="2035" />
    </Picker>
  )
}

export default PickerItem

const styles = StyleSheet.create({
  pickerContainer: {
    width: '80%',
    height: '80%',
  },
})
