import { SCREEN_HEIGHT } from "../../constants"
import { COMMENT_HEIGHT, MARGIN_TOP, NAME_HEIGHT } from "../../constants/animation";
import { SelectedComponent } from "./TAnimationsUtilities";

const COMPONENT_HEIGHT_VISIBLE_PORTION = .90

export const useAnimationUtilities = (component: SelectedComponent) => {
    const getData = (data = component) => {
        const center = SCREEN_HEIGHT/2 - (SCREEN_HEIGHT * .05)
        const componentHeight = data?.height + NAME_HEIGHT+COMMENT_HEIGHT+(MARGIN_TOP*2) // MARGIN_TOP for Name and Comment
        const componentY = (SCREEN_HEIGHT - componentHeight)/2 // component height + title+ titlePadding+comment + componentPadding
        return {
            center, componentHeight, componentY
        }
    }

    const animateTo = (component: SelectedComponent) => {
        const {center} = getData(component)
        const componentYPosition = center - (component?.height/2)
        return componentYPosition-component?.py
    }
    const marginTopOfTitle = (component: SelectedComponent, scrollY) => {
        const center = getData(component).center
        // 700/2 = 350 - 200 = 150 - 100 (header) = 50
        return scrollY + center -  ((component.height * COMPONENT_HEIGHT_VISIBLE_PORTION) / 2) -5
    }

    const marginTopOfComment = (component: SelectedComponent, scrollY: number) => {
        const center = getData(component).center
        // return getData(component).center +  (component.height / 2) + scrollY
        return scrollY + center +  ((component.height * COMPONENT_HEIGHT_VISIBLE_PORTION) / 2) 
    }
    const calculate = (component : SelectedComponent) => {
        return {
            ...getData(component),
            animateTo
        }
    }

    

    return {
        ...getData(),
        calculate,
        marginTopOfTitle,
        marginTopOfComment
    }
}
