import { ref, watch } from 'vue'

export default function useLocalStorage(key: string) {
  const items = ref(JSON.parse(localStorage.getItem(key)) || [])

  const addItem = (item) => {
    items.value.push(item)
  }

  const removeItem = (id: string) => {
    items.value = items.value.filter((item) => item.id !== id)
  }

  const updateItem = (updatedItem: any) => {
    items.value = items.value.map((item) => (item.id === updatedItem.id ? updatedItem : item))
  }

  watch(
    items,
    (newValue) => {
      localStorage.setItem(key, JSON.stringify(newValue))
    },
    { deep: true },
  )

  return {
    items,
    addItem,
    removeItem,
    updateItem,
  }
}
