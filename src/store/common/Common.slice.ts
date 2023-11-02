import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { Platform } from 'react-native'
import { getSubscriptionPackages } from '../../screens/Settings/SubscriptionModal/Subscription.api'
import { SubscriptionProduct } from '../../screens/Settings/SubscriptionModal/Subscription.props'
import { captureException } from '../../utils/sentry'
import { TFeatureFlagsResponse } from '../../fetchers/types/THelperApi'

const initialState = {
  subscriptionProducts: [] as SubscriptionProduct[],
  isSubscriptionListLoading: false as boolean,
  isImageLoading: true as boolean,
  numberOfImagesLoading: { '0': true, '1': true, '2': true } as {
    '0': boolean
    '1': boolean
    '2': boolean
  },
  log: {},
  isSubscriptionVisibleFromEmail: false as boolean,
  feature_dc_chicago_campaign: false as boolean,
  selectedCategoryButton: null as string | null,
  promptCategories: [] as string[],
  isViewAllEnabled: false as boolean,
}
export const getSubsCriptionProductThunk = createAsyncThunk(
  'common/getSubscriptionPackages',
  async () => {
    return await getSubscriptionPackages(Platform.OS as 'ios' | 'android')
  }
)

const CommonSlice = createSlice({
  name: 'commonSlice',
  initialState,
  reducers: {
    updateImageLoader: (
      state,
      { payload }: { payload: { key: '0' | '1' | '2'; value: boolean } }
    ) => {
      state.numberOfImagesLoading[payload.key] = payload.value
      if (
        !state.numberOfImagesLoading[0] &&
        !state.numberOfImagesLoading[1] &&
        !state.numberOfImagesLoading[2]
      ) {
        state.isImageLoading = false
      }
    }, // Log on development mode.
    addLog: (
      state,
      { payload }: PayloadAction<{ key: string; value: unknown }>
    ) => {
      state.log[payload.key] = payload.value
    },
    setSubscriptionVisibility: (state, { payload }: PayloadAction<boolean>) => {
      state.isSubscriptionVisibleFromEmail = payload
    },
    updateFeatureFlags: (
      state,
      { payload }: PayloadAction<TFeatureFlagsResponse>
    ) => {
      state.feature_dc_chicago_campaign = payload.feature_dc_chicago_campaign
    },
    updateCategoryButton: (state, { payload }: PayloadAction<string>) => {
      state.selectedCategoryButton = payload
    },
    updatePromptCategories: (state, { payload }: PayloadAction<string[]>) => {
      state.promptCategories = payload
    },
    updateIsViewOrBrowse: (state, { payload }: PayloadAction<boolean>) => {
      state.isViewAllEnabled = payload
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getSubsCriptionProductThunk.pending, (state) => {
      state.isSubscriptionListLoading = true
    }),
      builder.addCase(
        getSubsCriptionProductThunk.fulfilled,
        (state, { payload }) => {
          state.subscriptionProducts = payload
          state.isSubscriptionListLoading = false
        }
      ),
      builder.addCase(
        getSubsCriptionProductThunk.rejected,
        (state, { error }) => {
          state.isSubscriptionListLoading = false
          captureException(error as Error, '', '')
        }
      )
  },
})
export const {
  updateImageLoader,
  addLog,
  setSubscriptionVisibility,
  updateFeatureFlags,
  updateCategoryButton,
  updatePromptCategories,
  updateIsViewOrBrowse,
} = CommonSlice.actions
export default CommonSlice.reducer
