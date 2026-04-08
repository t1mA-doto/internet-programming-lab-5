<script setup lang="ts">
import NotesComponent from './components/NotesComponent.vue'
// import HeaderComponent from './components/HeaderComponent.vue'
</script>

<template>
  <div class="layout">
    <HeaderComponent />
    <h1>Мои заметки</h1>
    <NotesComponent />
  </div>
</template>

<style scoped>
.layout {
  width: 600px;
  margin: 50px auto;
  font-family: 'Courier New', Courier, monospace;
}

h1 {
  text-align: center;
  margin-bottom: 20px;
}
</style>
