<template>
  <div>
    Cart
    <br />
    count: {{ store.count }}
    <br />
    total: {{ store.total }}
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '@/stores/cart'

const store = useCartStore()
</script>
