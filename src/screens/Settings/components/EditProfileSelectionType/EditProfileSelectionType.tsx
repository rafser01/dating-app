import React, { useEffect, useState } from "react"
import Ionicons from 'react-native-vector-icons/Ionicons'
import { EditProfileContainer } from "../../../../components/EditProfileComponents/EditProfileContainer"
import { IconButton } from 'react-native-paper'
import { Box } from "../../../../components/Box"
import { RestyleText } from "../../../../components/ReStyleText"
import { palette } from "../../../../theme"
import { Divider } from "../../../../components"
import { translate } from "../../../../i18n"
import { StyleSheet, TouchableOpacity } from "react-native"
import { EditProfileCheckboxVisibility } from "../../../../components/EditProfileComponents/EditProfileCheckboxVisibility"


type Props = {
    onBackPress: () => void
    title: string
    selectionType: 'checkbox' | 'radio'
    data: string[]
    selectedValue: string
    isAlwaysHidden?: boolean
    defaultVisibility?: boolean
}
export const EditProfileSelectionType: React.FC<Props> = ({ onBackPress, title, selectedValue = '', selectionType = 'radio', data = [], isAlwaysHidden = false, defaultVisibility }) => {
    const [selectedItem, setSelectedItem] = useState<number | null>(null)
    const [isVisible, setVisible] = useState<boolean>(
        defaultVisibility === false ? false : true
    )
    useEffect(() => {
        if (selectedValue) {
            const index = data.indexOf(selectedValue)
            setSelectedItem(index)
        }
    }, [selectedValue])
    useEffect(() => {
        // mutate the value
    }, [selectedItem])

    const CheckboxIcon = ({ isSelected, index }: { isSelected: boolean, index: number }) => {
        const onPress = () => {
            setSelectedItem(index)
        }
        if (selectionType == 'checkbox') {
            if (isSelected) {
                return (
                    <IconButton
                        style={styles.icon}
                        icon={'checkbox-marked'}
                        color={palette.primary}
                        size={24}
                        onPress={onPress}
                    />
                )
            } else {
                return (
                    <TouchableOpacity onPress={onPress} style={styles.squareUnSelect} />
                )
            }

        } else {
            return (
                <TouchableOpacity style={isSelected ? styles.radioSelected : styles.radioUnselect} onPress={onPress} />
            )
        }

    }
    return (
        <EditProfileContainer leftIconAction={() => {
            onBackPress && onBackPress()
        }}
            title={title}
        >
            {
                data.map((item, index) => (
                    <Box key={index} marginHorizontal={'xl'}>
                        <Box marginVertical={'small'} flexDirection="row" alignItems="center" justifyContent="space-between">
                            <Box>
                                <RestyleText fontFamily="Poppins-Regular" fontSize={15} >{item}</RestyleText>
                            </Box>
                            <Box justifyContent="flex-end">
                                <CheckboxIcon index={index} isSelected={index == selectedItem} />
                            </Box>
                        </Box>
                        {
                            (data.length - 1) == index ? null : <Divider />
                        }
                    </Box>
                ))
            }

            {
                isAlwaysHidden ? <Box marginHorizontal={'xl'} marginTop={'xxl'}>
                    <Divider />
                    <Box flexDirection="row" alignItems="center" marginTop={'xl'}>
                        <Ionicons name='md-eye-off-outline' size={20} />
                        <RestyleText marginLeft={'small'} fontFamily="Poppins-Regular" fontSize={15}>{translate('common.hiddenOnProfile')}</RestyleText>
                    </Box>
                </Box> : <Box marginTop="96">
                    <EditProfileCheckboxVisibility
                        onPress={() => setVisible(!isVisible)}
                        checked={isVisible}
                    />
                </Box>
            }


        </EditProfileContainer>
    )
}


const styles = StyleSheet.create({
    icon: { marginRight: -10 },
    squareUnSelect: { width: 20, height: 20, borderRadius: 4, backgroundColor: palette.grey6, marginVertical: 14, marginRight: -3 },
    radioUnselect: { width: 20, height: 20, borderRadius: 10, backgroundColor: palette.grey6, marginVertical: 14, marginRight: -3 },
    radioSelected: { width: 20, height: 20, borderRadius: 10, marginVertical: 14, marginRight: -3, borderColor: palette.primary, borderWidth: 7 }
})