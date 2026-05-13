<template>
  <RouterView v-slot="{ Component }">
    <Transition name="spin" mode="out-in">
      <component :is="Component" :key="$route.fullPath" />
    </Transition>
  </RouterView>
</template>

<style>
.spin-enter-active,
.spin-leave-active {
  transition: all 0.4s ease;
}

.spin-enter-from {
  opacity: 0;
  transform: rotate(-5deg) scale(0.95);
}

.spin-leave-to {
  opacity: 0;
  transform: rotate(5deg) scale(0.95);
}
</style>