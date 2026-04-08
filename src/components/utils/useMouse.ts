import { onMounted, onUnmounted, ref } from 'vue'
export default function useMouse() {
  const x = ref(0)
  const y = ref(0)

  const mouseMove = (event) => {
    x.value = event.clientX
    y.value = event.clientY
  }

  onMounted(() => {
    document.addEventListener('mousemove', mouseMove)
  })

  onUnmounted(() => {
    document.removeEventListener('mousemove', mouseMove)
  })
  return {
    x,
    y,
  }
}
