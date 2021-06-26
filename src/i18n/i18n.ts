import * as Localization from 'expo-localization'
import i18n from 'i18n-js'
import es from './es.json'
import en from './en.json'

i18n.fallbacks = true
i18n.translations = { en, es }

i18n.locale = Localization.locale
i18n.fallbacks = 'es'
