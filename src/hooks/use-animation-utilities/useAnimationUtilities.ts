import { SCREEN_HEIGHT } from "../../constants"

type Component = {component: {width: number; height: number, py?: number}}

export const useAnimationUtilities = ({component}: Component) => {
    const getData = (data = component) => {
        const center = SCREEN_HEIGHT/2
        const componentHeight = data?.height + 60+20+ 120+20
        const componentY = (SCREEN_HEIGHT - componentHeight)/2 // component height + title+ titlePadding+comment + componentPadding
        return {
            center, componentHeight, componentY
        }
    }
    const calculate = ({component} : Component) => {

        return {
            ...getData(component),
            animateTo: getData(component).center-component?.py
        }
    }

    

    return {
        ...getData(),
        calculate
    }
}
