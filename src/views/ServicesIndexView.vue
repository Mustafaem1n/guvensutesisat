<template>
  <div class="services-index-page">
    <div class="page-header">
      <div class="container">
        <h1>Hizmetlerimiz</h1>
        <p class="subtitle">Tüm Tesisat Sorunlarınıza Profesyonel Çözüm</p>
      </div>
    </div>

    <div class="container main-content">
      <div class="services-grid">
        <ServiceCard v-for="service in services" :key="service.id" :service="service" />
      </div>
    </div>
  </div>
</template>

<script setup>
import ServiceCard from '../components/ui/ServiceCard.vue';
import { services } from '../data/content.js';
</script>

<style scoped>
.page-header {
  background-color: #f3f4f6;
  padding: 60px 0;
  text-align: center;
  border-bottom: 1px solid #e5e7eb;
}
.page-header h1 {
  font-size: 2.5rem;
  color: #0b1c3a;
  margin: 0;
}
.page-header .subtitle {
  font-size: 1.2rem;
  color: #6b7280;
  margin-top: 10px;
}
.main-content {
  padding: 80px 15px;
}
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}
</style>
