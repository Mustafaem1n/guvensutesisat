<template>
  <div>
    <ServiceDetailView v-if="serviceData" :service="serviceData" />
    <LocationDetailView v-else-if="locationData" :location="locationData" />
    <div v-else class="container not-found">Sayfa Bulunamadı. <router-link to="/">Anasayfaya Dön</router-link></div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { services, mainLocations, subLocations } from '../data/content.js';
import ServiceDetailView from './ServiceDetailView.vue';
import LocationDetailView from './LocationDetailView.vue';

const route = useRoute();
const slug = computed(() => route.params.slug);

const serviceData = computed(() => services.find(s => s.slug === slug.value));

const locationData = computed(() => {
  let loc = mainLocations.find(l => l.slug === slug.value);
  if (loc) return { ...loc, isMain: true };
  let subLoc = subLocations.find(l => l.slug === slug.value);
  if (subLoc) {
    let parentLoc = mainLocations.find(l => l.slug === subLoc.parent);
    return { ...subLoc, isMain: false, mainName: parentLoc ? parentLoc.name : '' };
  }
  return null;
});
</script>

<style scoped>
.not-found {
  padding: 100px 15px;
  text-align: center;
  font-size: 1.5rem;
}
.not-found a {
  color: #0ea5e9;
  text-decoration: underline;
}
</style>
