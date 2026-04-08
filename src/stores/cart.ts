import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', () => {
  const items = ref<{}[]>(JSON.parse(localStorage.getItem('cart')) || [])

  const addItem = (item) => {
    items.value.push(item)
  }

  const count = computed(() => items.value.length)
  const total = computed(() => items.value.reduce((total, item) => total + item.price, 0))

  watch(
    items,
    (newItems) => {
      localStorage.setItem('cart', JSON.stringify(newItems))
    },
    { deep: true },
  )

  return {
    items,
    count,
    total,
    addItem,
  }
})
