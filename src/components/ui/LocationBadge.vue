<template>
  <router-link :to="`/${location.slug}`" class="location-badge">
    <span class="pin">📍</span>
    <span class="location-name">{{ location.title || location.name }}</span>
  </router-link>
</template>

<script setup>
defineProps({
  location: {
    type: Object,
    required: true
  }
});
</script>

<style scoped>
.location-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background-color: #f9fafb;
  border: 1px solid #e5e7eb;
  padding: 15px 25px;
  border-radius: 50px;
  text-decoration: none;
  color: #374151;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 4px 6px rgba(0,0,0,0.02);
}
.location-badge:hover {
  background-color: #0ea5e9;
  border-color: #0ea5e9;
  color: #fff;
  transform: translateY(-3px);
  box-shadow: 0 10px 15px rgba(255,59,59,0.2);
}
.pin {
  font-size: 1.2rem;
}
</style>
