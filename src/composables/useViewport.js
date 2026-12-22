import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

// 视口模式：<900 手机（底部抽屉布局），900–1280 平板（2×2 网格），≥1280 桌面
export function useViewport() {
  const width = ref(typeof window !== 'undefined' ? window.innerWidth : 1440)
  const height = ref(typeof window !== 'undefined' ? window.innerHeight : 900)
  const onResize = () => {
    width.value = window.innerWidth
    height.value = window.innerHeight
  }
  onMounted(() => window.addEventListener('resize', onResize))
  onBeforeUnmount(() => window.removeEventListener('resize', onResize))

  const mode = computed(() => (width.value < 900 ? 'mobile' : width.value < 1280 ? 'tablet' : 'desktop'))
  return {
    width,
    height,
    mode,
    isMobile: computed(() => mode.value === 'mobile'),
    isTablet: computed(() => mode.value === 'tablet'),
    isDesktop: computed(() => mode.value === 'desktop')
  }
}
