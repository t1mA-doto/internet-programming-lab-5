<template>
  <ul>
    <li v-for="product in store.items" :key="product.id">
      {{ product.name }} - {{ product.price }}
    </li>
  </ul>
  <input type="text" v-model="newProduct" />
  <button @click="addProduct">ADD</button>
</template>

<script setup lang="ts">
import { useCartStore } from '@/stores/cart'
import { ref } from 'vue'

const store = useCartStore()
const newProduct = ref<string>('')

const addProduct = () => {
  store.addItem({
    id: new Date().toString(),
    name: newProduct.value,
    price: 200,
  })

  newProduct.value = ''
}
</script>
