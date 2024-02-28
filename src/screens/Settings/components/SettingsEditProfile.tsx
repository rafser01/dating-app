import React, { useState } from 'react'
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from 'react-native'
import styled from 'styled-components/native'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import Entypo from 'react-native-vector-icons/Entypo'

import { getUserImages, deleteUserImage } from '../../../fetchers/user_images'
import { TUserImage } from '../../../fetchers/user_images.types'
import { getUserQuotes, upsertUserQuote } from '../../../fetchers/user_quotes'
import {
  TUserQuote,
  TUpsertUserQuoteRequest,
} from '../../../fetchers/user_quotes.types'
import Text from '../../../components/Text'
import UploadImage from '../../../components/UploadImage'
import ProfileAnswers from '../../../components/ProfileAnswers'
import {
  PHOTOS_QUANTITY,
  REQUIRED_PHOTOS_QUANTITY,
  REQUIRED_PHOTOS_QUANTITY_TEXT,
} from '../../../constants/photo'
import {
  REQUIRED_ANSWERS_QUANTITY,
  REQUIRED_ANSWERS_QUANTITY_TEXT,
} from '../../../constants/answer'

import { translate } from '../../../i18n'
import { useSelector } from 'react-redux'
import { AppDispatch, getUserThunk, RootState } from '../../../store'
import { useDispatch } from 'react-redux'
import { palette, typography } from '../../../theme'
import { SectionTitle } from '../../../components/SectionTitle'
import { Box } from '../../../components/Box'
import { RestyleText } from '../../../components/ReStyleText'
import { AboutMeEntityProps } from '../Settings.props'
// import Modal from 'react-native-modal'
import { EditProfileInputType } from './EditProfileInputType/EditProfileInputType'
import {
  getChurchTeachingLabel,
  getDatingIntention,
} from '../../../utils/SettingsUtils'
import {
  ABOUT_ME_ENTITIES,
  CHURCH_TEACHINGS,
  DATING_INTENTIONS,
  EDUCATION_LEVELS,
  MASS_ATTENDANCE_LIST,
} from '../../../constants/SettingsConstant'
import { EditProfileSelectionType } from './EditProfileSelectionType/EditProfileSelectionType'
import { EditProfileAge } from './EditProfileAge'
import { EditLocation } from './EditLocation'
import { EditHeight } from './EditHeight'

import { convertToFeetAndInches } from '../../../utils/Signup.Utils'
import Animated, {
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { IS_IOS } from '../../../constants/breakpoint'
import { dynamicCSS } from '../../../utils/styleUtils'

const StyledText = styled(Text)`
  margin-top: 15px;
`

const SettingsEditProfile = () => {
  const queryClient = useQueryClient()
  const [loadingCompleted, setLoadingCompleted] = useState<boolean>(true)

  const initialLoadingState = []
  for (let i = 0; i < PHOTOS_QUANTITY; i++) {
    initialLoadingState.push(false)
  }

  const { user } = useSelector((state: RootState) => state.auth)

  const { data: userImagesData, isLoading: isLoadingImageData } = useQuery<
    TUserImage[],
    Error
  >({
    queryKey: ['UserImages', user?.id],
    queryFn: () => getUserImages(user?.id),
  })

  const userImages =
    userImagesData?.filter((imageData) => !imageData.deleted) || []

  const { data: userQuotesData } = useQuery<TUserQuote[], Error>({
    queryKey: [`UserQuotes${user?.id}`],
    queryFn: () => getUserQuotes(user?.id),
  })

  const { mutate: mutateUpsertUserQuote } = useMutation(
    (body: TUpsertUserQuoteRequest) => upsertUserQuote(body),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['UserQuotes', user?.id])
      },
    }
  )

  const { mutate: mutateDeleteUserImage } = useMutation(
    async (id: string) => await deleteUserImage(id),
    {
      onSuccess: async () => {
        dispatch(getUserThunk())
        await queryClient.invalidateQueries({
          queryKey: ['UserImages', user?.id],
        })
        setLoadingCompleted(true)
      },
      onError: () => {
        setLoadingCompleted(true)
      },
    }
  )

  const [isModalVisible, setModalVisible] = useState<boolean>(false)
  const [typeOfModal, setTypeOfModal] = useState<
    typeof ABOUT_ME_ENTITIES[number] | null
  >(null)
  /*
   * bug: UI issue in the Profile screen: The right arrow icons, whether visible or always hidden,
   * are not aligned on the same right side.
   */
  const dispatch = useDispatch<AppDispatch>()
  const AboutMeEntity: React.FC<AboutMeEntityProps> = ({
    title,
    value,
    visibility,
    placeHolder,
    onPress,
    hasNEWBubble,
  }) => {
    return (
      <TouchableOpacity onPress={onPress}>
        <Box
          justifyContent="space-between"
          paddingVertical="small"
          flexDirection="row">
          <Box flexDirection="column" flexShrink={1}>
            <Box flexDirection="row">
              <RestyleText
                fontFamily={typography['poppins-medium']}
                fontSize={14}
                fontWeight={IS_IOS ? '500' : '100'}>
                {title || ''}
              </RestyleText>
              {hasNEWBubble ? (
                <Box
                  backgroundColor="primary"
                  marginHorizontal={'small'}
                  paddingHorizontal={'small'}
                  borderRadius={18}
                  paddingVertical={'tiny'}>
                  <RestyleText
                    color="white"
                    fontFamily="Poppins-Bold"
                    fontSize={12}
                    fontWeight="bold">
                    {translate('settings.new')}
                  </RestyleText>
                </Box>
              ) : null}
            </Box>
            <RestyleText
              fontFamily={typography.poppins}
              fontSize={14}
              lineHeight={25}
              fontWeight="400"
              color="grey8">
              {value ? value : placeHolder}
            </RestyleText>
          </Box>
          <Box
            flexDirection="row"
            alignItems="center"
            flexShrink={0}
            paddingLeft={'small'}>
            {visibility != undefined && (
              <RestyleText
                fontFamily={typography['poppins-medium']}
                paddingRight="small"
                color="grey8">
                {visibility || ''}
              </RestyleText>
            )}
            <Entypo name="chevron-right" size={18} />
          </Box>
        </Box>
        <Box>
          <Box height={0.6} backgroundColor="white5" />
        </Box>
      </TouchableOpacity>
    )
  }
  const renderEditComponent = () => {
    switch (typeOfModal) {
      case 'work':
        return (
          <EditProfileInputType
            title={translate('settings.work')}
            placeholder={translate('settings.workPlaceholder')}
            defaultValue={user?.occupation}
            defaultVisibility={user?.occupation_visible ? true : false}
            onBackPress={() => setModalVisible(false)}
            type="occupation"
          />
        )
      case 'jobTitle':
        return (
          <EditProfileInputType
            title={translate('settings.jobTitle')}
            placeholder={translate('settings.jobTitlePlaceholder')}
            defaultValue={user?.job_title}
            defaultVisibility={user?.job_title_visible ? true : false}
            onBackPress={() => setModalVisible(false)}
            type="job_title"
          />
        )
      case 'school':
        return (
          <EditProfileInputType
            title={translate('settings.school')}
            placeholder={translate('settings.schoolPlaceholder')}
            defaultValue={user?.school}
            defaultVisibility={user?.school ? true : false}
            onBackPress={() => setModalVisible(false)}
            type="school"
          />
        )
      case 'educationLevel':
        return (
          <EditProfileSelectionType
            data={EDUCATION_LEVELS}
            onBackPress={() => setModalVisible(false)}
            selectedValue={user?.education_level || ''}
            selectionType="radio"
            title={translate('settings.educationLevel')}
            isAlwaysHidden={true}
            userAttribute={'education_level'}
          />
        )
      case 'massAttendance':
        return (
          <EditProfileSelectionType
            data={MASS_ATTENDANCE_LIST}
            defaultVisibility={user?.go_to_mass_visible}
            onBackPress={() => setModalVisible(false)}
            selectedValue={user?.go_to_mass || ''}
            selectionType="radio"
            title={translate('settings.massAttendance')}
            isAlwaysHidden={false}
            userAttribute={'go_to_mass'}
          />
        )
      case 'churchTeachings':
        return (
          <EditProfileSelectionType
            data={CHURCH_TEACHINGS}
            defaultVisibility={user?.church_teaching_visible}
            onBackPress={() => setModalVisible(false)}
            selectionType="checkbox"
            title={translate('settings.churchTeachings')}
            isAlwaysHidden={false}
            userAttributeForVisibility={'church_teaching_visible'}
            userAttribute={''}
            isMultipleSelection={true}
          />
        )
      case 'datingIntentions':
        return (
          <EditProfileSelectionType
            data={DATING_INTENTIONS.map((i) => getDatingIntention(i))}
            defaultVisibility={user?.dating_intentions_visible}
            onBackPress={() => setModalVisible(false)}
            selectedValue={getDatingIntention(user?.dating_intentions) || ''}
            selectionType="radio"
            title={translate('settings.datingIntensions')}
            isAlwaysHidden={false}
            userAttribute={'dating_intentions'}
            parse={(value: string) => {
              let ENUM_KEY = ''
              DATING_INTENTIONS.map((i) => {
                if (translate(`signupGoToMass.${i}`) == value) {
                  ENUM_KEY = i
                }
              })
              return ENUM_KEY
            }}
          />
        )
      case 'name':
        return (
          <EditProfileInputType
            title={translate('settings.name')}
            placeholder={translate('settings.name')}
            defaultValue={user?.first_name}
            // defaultVisibility={}
            onBackPress={() => setModalVisible(false)}
            type="first_name"
            isAlwaysVisible={true}
          />
        )
      case 'age':
        return (
          <EditProfileAge
            userAge={user?.age || 18}
            onBackPress={() => setModalVisible(false)}
          />
        )
      case 'location':
        return <EditLocation onBackPress={() => setModalVisible(false)} />
      case 'height':
        return (
          <EditHeight
            backAction={() => setModalVisible(false)}
            defaultValue={user?.height}
          />
        )
    }
    return <Box />
  }
  const isLessThan1MonthCompareToJune =
    new Date(2023, 5, 30).getTime() - new Date().getTime()
  const requiredPhotosViewHeight = useSharedValue(0)
  const requiredPhotosStyle = useAnimatedStyle(() => ({
    height: interpolate(requiredPhotosViewHeight.value, [0, 1], [0, 56]),
    opacity: interpolate(requiredPhotosViewHeight.value, [0, 1], [0, 1]),
    marginTop: 10,
  }))

  return (
    <SafeAreaView style={dynamicCSS('marginBottom', '22%')}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Box style={styles.container}>
          {!isLoadingImageData &&
            (userImages.length < REQUIRED_PHOTOS_QUANTITY ||
              (userQuotesData &&
                userQuotesData.length < REQUIRED_ANSWERS_QUANTITY)) && (
              <StyledText size={12} align="center" color="font">
                {translate('settings.requiresImagesAndResponse', {
                  REQUIRED_PHOTOS_QUANTITY_TEXT,
                  REQUIRED_ANSWERS_QUANTITY_TEXT,
                })}
              </StyledText>
            )}
          {
            <Animated.View style={requiredPhotosStyle}>
              <RestyleText color="font" fontSize={12} textAlign="center">
                {translate('settings.requiresUserImages', {
                  REQUIRED_PHOTOS_QUANTITY_TEXT,
                })}
              </RestyleText>
            </Animated.View>
          }

          {/* -=-=- My photos -=-=- */}
          <>
            <SectionTitle
              title={translate('settings.myPhotos')}
              hasDivider={false}
            />
            {userImages && (
              <UploadImage
                isPostEdit={true}
                showPrompt={false}
                showRequired={false}
                required={REQUIRED_PHOTOS_QUANTITY}
                onLoaded={async () => {
                  await queryClient.invalidateQueries({
                    queryKey: ['UserImages', user?.id],
                  })
                  dispatch(getUserThunk())
                }}
                onRemove={async (images: TUserImage[]) => {
                  for (const image of images) {
                    await mutateDeleteUserImage(image.id)
                  }
                }}
                showMessage={() => {
                  // pass
                }}
                userImages={userImages}
                loadingCompleted={loadingCompleted}
                setAlertImagesRequirement={(v) => {
                  if (v) {
                    runOnJS(
                      (requiredPhotosViewHeight.value = withTiming(1, {
                        duration: 500,
                      }))
                    )()
                  } else {
                    runOnJS(
                      (requiredPhotosViewHeight.value = withTiming(0, {
                        duration: 500,
                      }))
                    )()
                  }
                }}
              />
            )}
          </>

          {/* =-=-= Profile Answare =-=-= */}
          <>
            <SectionTitle
              title={translate('settings.writePrompts3')}
              hasDivider={false}
            />
            {userQuotesData && userQuotesData.length > 0 && (
              <ProfileAnswers
                showRequired={false}
                answers={userQuotesData}
                onUserQuotesChange={async (quote: TUpsertUserQuoteRequest) => {
                  await mutateUpsertUserQuote(quote)
                }}
                onDisabled={() => {
                  // pass
                }}
              />
            )}
          </>

          {/* =-=-= My Details =-=-= */}
          <>
            <SectionTitle
              title={translate('settings.myDetails')}
              hasDivider={true}
            />
            <AboutMeEntity
              title={translate('settings.work')}
              onPress={() => {
                setTypeOfModal('work')
                setModalVisible(true)
              }}
              placeHolder={translate('common.none')}
              value={user?.occupation || undefined}
              visibility={
                user?.occupation == null
                  ? 'Hidden'
                  : user?.occupation_visible
                  ? 'Visible'
                  : 'Hidden'
              }
            />
            <AboutMeEntity
              title={translate('settings.jobTitle')}
              onPress={() => {
                setTypeOfModal('jobTitle')
                setModalVisible(true)
              }}
              placeHolder={translate('common.none')}
              value={user?.job_title || undefined}
              visibility={
                user?.job_title == null
                  ? 'Hidden'
                  : user?.job_title_visible
                  ? 'Visible'
                  : 'Hidden'
              }
            />
            <AboutMeEntity
              title={translate('settings.school')}
              onPress={() => {
                setTypeOfModal('school')
                setModalVisible(true)
              }}
              placeHolder={translate('common.none')}
              value={user?.school || undefined}
              visibility={
                user?.school == null
                  ? 'Hidden'
                  : user?.school_visible
                  ? 'Visible'
                  : 'Hidden'
              }
            />
            <AboutMeEntity
              title={translate('settings.educationLevel')}
              onPress={() => {
                setTypeOfModal('educationLevel')
                setModalVisible(true)
              }}
              placeHolder={translate('common.none')}
              value={user?.education_level || undefined}
              visibility={'Always Hidden'}
              hasNEWBubble={isLessThan1MonthCompareToJune > 0}
            />
            <AboutMeEntity
              title={translate('settings.massAttendance')}
              onPress={() => {
                setTypeOfModal('massAttendance')
                setModalVisible(true)
              }}
              placeHolder={translate('common.none')}
              value={user?.go_to_mass || undefined}
              visibility={user?.go_to_mass_visible ? 'Visible' : 'Hidden'}
              hasNEWBubble={isLessThan1MonthCompareToJune > 0}
            />
            <AboutMeEntity
              title={translate('settings.churchTeachings')}
              onPress={() => {
                setTypeOfModal('churchTeachings')
                setModalVisible(true)
              }}
              placeHolder={translate('common.none')}
              value={(user && getChurchTeachingLabel(user)) || undefined}
              visibility={user?.church_teaching_visible ? 'Visible' : 'Hidden'}
              hasNEWBubble={isLessThan1MonthCompareToJune > 0}
            />
            <AboutMeEntity
              title={translate('settings.datingIntensions')}
              onPress={() => {
                setTypeOfModal('datingIntentions')
                setModalVisible(true)
              }}
              placeHolder={translate('common.none')}
              value={
                user?.dating_intentions
                  ? getDatingIntention(user?.dating_intentions)
                  : undefined
              }
              visibility={
                user?.dating_intentions_visible ? 'Visible' : 'Hidden'
              }
              hasNEWBubble={isLessThan1MonthCompareToJune > 0}
            />
          </>

          <Box marginTop="twenty" />

          {/* <SettingTitleText>{translate('settings.aboutMe')}</SettingTitleText>
          <AboutMe /> */}

          {/* -=-=- My Basics -=-=- */}
          <>
            <SectionTitle
              title={translate('settings.myBasics')}
              hasDivider={true}
            />
            <AboutMeEntity
              title={translate('settings.name')}
              onPress={() => {
                setTypeOfModal('name')
                setModalVisible(true)
              }}
              placeHolder={translate('common.none')}
              value={user?.first_name}
              visibility={undefined}
            />
            <AboutMeEntity
              title={translate('settings.age')}
              onPress={() => {
                setTypeOfModal('age')
                setModalVisible(true)
              }}
              placeHolder={translate('common.none')}
              value={user?.age}
              visibility={'Always Visible'}
            />
            <AboutMeEntity
              title={translate('settings.height')}
              onPress={() => {
                setTypeOfModal('height')
                setModalVisible(true)
              }}
              placeHolder={translate('common.none')}
              value={
                user?.height ? convertToFeetAndInches(user?.height) : undefined
              }
              visibility={'Always Visible'}
              hasNEWBubble={isLessThan1MonthCompareToJune > 0}
            />
            <AboutMeEntity
              title={translate('settings.location')}
              onPress={() => {
                setTypeOfModal('location')
                setModalVisible(true)
              }}
              placeHolder={translate('common.none')}
              value={user?.location}
              visibility={'Always Visible'}
            />
          </>
        </Box>
      </ScrollView>
      <Modal
        // animationIn={'slideInUp'}
        animationType="slide"
        visible={isModalVisible}
        style={StyleSheet.absoluteFill}>
        {renderEditComponent()}
      </Modal>
    </SafeAreaView>
  )
}

export default SettingsEditProfile

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, backgroundColor: palette.white },
})
