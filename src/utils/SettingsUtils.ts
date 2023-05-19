
import { DATING_INTENTIONS } from "../constants/SettingsConstant";
import { TUser } from "../fetchers/users.types";
import { translate } from "../i18n";

export const extractChurchTeachings = (user: TUser): {label?: string} => {
    const keys: string[] = Object.keys(user).filter(element => element.includes('church_teaching'));
    const selectedValue = {}
    keys.forEach(item => {
        if(item != 'church_teaching_visible'){
            if(user[item]){
                selectedValue[item] = true
                selectedValue['label'] = translate(`settings.${item}`)
            }
        }
    })

    return selectedValue

}

export const getDatingIntention = (intention: typeof DATING_INTENTIONS[number] ) => {
    return translate(`signupGoToMass.${intention}`) || translate(`common.none`)
}