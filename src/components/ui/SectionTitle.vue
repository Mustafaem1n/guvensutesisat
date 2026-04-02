<template>
  <div class="section-title">
    <h2>{{ title }}</h2>
    <div class="underline"></div>
    <p v-if="subtitle" class="subtitle">{{ subtitle }}</p>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: ''
  }
});
</script>

<style scoped>
.section-title {
  text-align: center;
  margin-bottom: 50px;
}
.section-title h2 {
  font-size: 2.2rem;
  color: #0b1c3a;
  margin-bottom: 15px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 1px;
}
.subtitle {
  color: #6b7280;
  font-size: 1.1rem;
  max-width: 600px;
  margin: 0 auto 20px auto;
}
.underline {
  width: 80px;
  height: 4px;
  background-color: #0ea5e9;
  margin: 0 auto;
  border-radius: 2px;
}
</style>
