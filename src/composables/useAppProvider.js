/**
 * useAppProvider —— 新手引导（Tour）提供者
 * ---------------------------------------------------------------------------
 * 【确定部分】函数名/字段来自组件解构（shouldStartTour/getCurrentStep/TourStep/
 *   saveStep/highlightElement/showCenteredPopover/destroyDriver/completeTour/
 *   forceStartTour/isInStarRatingTour）。
 * 【推断部分】原实现依赖 driver.js 做元素高亮与分步引导，其具体 DOM 选择器和文案
 *   在编译产物中无法逐字还原，此处给出保持 API 契约的安全实现（不阻断业务）。
 */
import { ref, computed } from 'vue'

const currentStep = ref(0)
const completed = ref(localStorage.getItem('guide-completed') === '1')
const forced = ref(false)
const starRatingTour = ref(false)

export const TourStep = Object.freeze({
  WELCOME: 0, HOME: 1, TICKET: 2, COMMUNITY: 3, RATING: 4, PROFILE: 5, DONE: 99,
})

export function useAppProvider() {
  const shouldStartTour = () => !completed.value || forced.value
  const getCurrentStep = () => currentStep.value
  const saveStep = (step) => { currentStep.value = step }
  const completeTour = () => {
    completed.value = true
    localStorage.setItem('guide-completed', '1')
    forced.value = false
  }
  const forceStartTour = () => { forced.value = true; currentStep.value = 0 }
  const highlightElement = (_selector, _opts) => { /* 推断：driver.js 高亮，安全空实现 */ }
  const showCenteredPopover = (_opts) => { /* 推断：居中引导气泡，安全空实现 */ }
  const destroyDriver = () => { /* 推断：销毁 driver 实例，安全空实现 */ }
  const isInStarRatingTour = () => starRatingTour.value

  return {
    currentStep,
    isCompleted: computed(() => completed.value),
    shouldStartTour,
    getCurrentStep,
    TourStep,
    saveStep,
    highlightElement,
    showCenteredPopover,
    destroyDriver,
    completeTour,
    forceStartTour,
    isInStarRatingTour,
  }
}
