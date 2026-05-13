<template>
  <div class="page">
    <!-- Back button -->
    <Button
      label="Go Back"
      icon="pi pi-arrow-left"
      class="back-btn"
      @click="router.push('/')"
    />

    <h1 class="title">{{ breed }}</h1>

    <!-- Loading -->
    <div v-if="isLoading" class="center">
      <ProgressSpinner />
    </div>

    <!-- Error -->
    <div v-else-if="isError" class="center error">
      <p>Something went wrong , please try again.</p>
    </div>

    <!-- Dog image -->
    <div v-else class="image-wrapper">
      <img
        :src="imageUrl"
        :alt="breed"
        class="dog-image"
        @load="imageLoaded = true"
        :class="{ visible: imageLoaded }"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'
import axios from 'axios'
import Button from 'primevue/button'
import ProgressSpinner from 'primevue/progressspinner'

const route = useRoute()
const router = useRouter()

// Get the breed name from the URL
const breed = route.params.breed

// This tracks if the image has loaded
const imageLoaded = ref(false)

// get a random image for this breed
const { data: imageUrl, isLoading, isError } = useQuery({
  queryKey: ['breed-image', breed],
  queryFn: async () => {
    const response = await axios.get(`https://dog.ceo/api/breed/${breed}/images/random`)
    return response.data.message
  }
})
</script>

<style scoped>
.page {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  
}

.back-btn {
  align-self: flex-start;
  background-color: var(--deep-pink);
  border: none;
  font-family: "Chewy", system-ui;
  font-size: 1rem;
}

.title {
  font-family: "Chewy", system-ui;
  font-size: 3rem;
  color: var(--banana-cream);
  text-transform: capitalize;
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

.image-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
}

.dog-image {
  width: 100%;
  max-width: 600px;
  border-radius: 24px;
  border: 4px solid var(--lavender-purple);
  opacity: 0;
  transition: opacity 0.6s ease;
}

.dog-image.visible {
  opacity: 1;
}
</style>