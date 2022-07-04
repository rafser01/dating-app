export interface HowToReachSurveyModalProps {
  isVisible: boolean
  isThankYou: boolean
  setSurveyVisible: (v: boolean) => boolean
  setIsThankYou: (v: boolean) => boolean
}
export interface SurveyElementProps {
  title: string
  inputOther: string
  onChangeOther: (value: string) => void
  checked: boolean
  handleCheck: (item: Item, checked: boolean) => void
  item: Item
}

export interface Item {
  id: number
  title: string
  checked: boolean
}
