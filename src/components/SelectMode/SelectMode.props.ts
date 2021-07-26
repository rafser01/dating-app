import { MatchOption } from '../../types/api/match-option'

export interface SelectModeProps {
    showSubTitle?: boolean
    value?: MatchOption | null | undefined
    onChange?: (mode: MatchOption) => void
}
