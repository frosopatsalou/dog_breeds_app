<template>
  <div class="page">
    <h1 class="title">Dog Breed Website</h1>

    <!-- loading  -->
    <div v-if="isLoading" class="center">
      <ProgressSpinner />
    </div>

    <!-- error  -->
    <div v-else-if="isError" class="center error">
      <p>Something went wrong, please try again.</p>
    </div>

    <!-- breeds grid -->
    <div v-else class="grid">
      <Card
        v-for="breed in breeds"
        :key="breed"
        class="breed-card"
        @click="goToBreed(breed)"
      >
        <template #title>
          {{ breed }}
        </template>
        <template #footer>
          <Button 
  label="View Breed" 
  icon="pi pi-arrow-right" 
  style="background: var(--deep-pink); border: none; font-family: 'Chewy', system-ui; font-size: 1rem;"
/>
        </template>
      </Card>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'
import axios from 'axios'
import Card from 'primevue/card'
import Button from 'primevue/button'
import ProgressSpinner from 'primevue/progressspinner'

const router = useRouter()

// Breeds from dog CEO API
const { data: breeds, isLoading, isError } = useQuery({
  queryKey: ['breeds'],
  queryFn: async () => {
    const response = await axios.get('https://dog.ceo/api/breeds/list/all')
    // main breed names
    return Object.keys(response.data.message)
  }
})

// Navigate to the detail page when a card is clicked
function goToBreed(breed) {
  router.push({ name: 'breed-detail', params: { breed } })
}
</script>

<style scoped>
.page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.title {
  text-align: center;
  font-size: 3rem;
  margin-bottom: 2rem;
  font-family: "Chewy", system-ui;
  color: var(--banana-cream);
}

.center {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 300px;
}

.error {
  color: var(--deep-pink);
  font-size: 1.2rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;
}

.breed-card {
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  text-transform: capitalize;
  font-family: "Chewy", system-ui;
  background-color: white;
  border: 3px solid var(--deep-pink);
  border-radius: 16px;
  color: #1a1a1a;
}

.breed-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 8px 30px rgba(155, 93, 229, 0.3);
  border-color: var(--banana-cream);
}
</style>