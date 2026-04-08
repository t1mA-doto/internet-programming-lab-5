<script setup lang="ts">
import { ref } from 'vue'
import useLocalStorage from '@/components/utils/useLocalStorage'

const { items: notes, addItem, removeItem, updateItem } = useLocalStorage('notes')

const newTitle = ref('')
const newText = ref('')

const editingId = ref<string | null>(null)
const editTitle = ref('')
const editText = ref('')

const addNote = () => {
  if (!newTitle.value || !newText.value) return

  addItem({
    id: new Date().toString(),
    title: newTitle.value,
    text: newText.value,
  })

  newTitle.value = ''
  newText.value = ''
}

const startEdit = (note: any) => {
  editingId.value = note.id
  editTitle.value = note.title
  editText.value = note.text
}

const saveEdit = () => {
  updateItem({
    id: editingId.value,
    title: editTitle.value,
    text: editText.value,
  })

  editingId.value = null
  editTitle.value = ''
  editText.value = ''
}
</script>

<template>
  <form @submit.prevent="addNote" class="form">
    <div class="form-container">
      <input v-model="newTitle" placeholder="Введите заголовок заметки" class="form-input" />
      <input v-model="newText" placeholder="Введите текст заметки" class="form-input" />
      <button type="submit" class="add-btn">Добавить заметку</button>
    </div>
  </form>

  <ul>
    <li v-for="note in notes" :key="note.id">
      <!-- 📝 Режим просмотра -->
      <div v-if="editingId !== note.id">
        <b>{{ note.title.toUpperCase() }}</b>
        <br />
        {{ note.text }}
        <br />
        <div class="actions">
          <button @click="startEdit(note)">Изменить</button>
          <button @click="removeItem(note.id)">Удалить</button>
        </div>
      </div>

      <div v-else class="edit-block">
        <input v-model="editTitle" placeholder="Введите новый заголовок заметки" />
        <input v-model="editText" placeholder="Введите новый текст заметки" />
        <button @click="saveEdit">Сохранить</button>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.form {
  margin-bottom: 20px;
}

.form-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 1px solid black;
  border-radius: 25px;
  padding: 20px;
  text-align: center;
  width: 100%;
  box-sizing: border-box;
}

.form-input {
  width: 80%;
  max-width: 300px;
}

ul {
  padding: 0;
}

li {
  list-style: none;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 10px;
  margin-bottom: 10px;
  background: #fafafa;
}

input {
  padding: 8px;
  margin-top: 15px;
  border-radius: 6px;
  border: 1px solid #ccc;
}

button {
  margin-top: 8px;
  margin-bottom: 10px;
  padding: 5px 10px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.add-btn {
  background: #4caf50;
  color: white;
  margin-top: 15px;
}

.add-btn:hover {
  background: #3e9442;
}

button:not(.add-btn) {
  background: #ddd;
}

button:hover {
  opacity: 0.9;
}

.actions {
  display: flex;
  gap: 10px;
  margin-top: 5px;
  justify-content: flex-end;
}

.edit-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 5px;
}

li {
  line-height: 1.4;
}

b {
  font-weight: 700;
}
</style>
