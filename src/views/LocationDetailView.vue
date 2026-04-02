<template>
  <div class="location-detail-page">
    <div class="page-header">
      <div class="container">
        <h1>{{ location.title || location.name }}</h1>
        <p v-if="!location.isMain" class="subtitle">{{ location.mainName }} ilçesine bağlı hizmet bölgemiz</p>
      </div>
    </div>
    
    <div class="container main-content">
      <div class="content-body">
        <div v-for="(section, idx) in generatedContent" :key="idx" class="content-section">
          <h2>{{ section.heading }}</h2>
          <p v-html="formatText(section.body)"></p>
        </div>
        
        <div v-if="location.isMain" class="sub-locations-section">
          <h2>{{ location.name }} Hizmet Bölgeleri</h2>
          <div class="locations-grid">
            <router-link 
              v-for="subLoc in relatedSubLocations" 
              :key="subLoc.slug" 
              :to="`/${subLoc.slug}`"
              class="sub-location-link"
            >
              📍 {{ subLoc.name }}
            </router-link>
          </div>
        </div>
      </div>
      
      <aside class="sidebar">
        <div class="sidebar-widget">
          <h3>Diğer Hizmet Bölgeleri</h3>
          <ul class="location-list">
            <li v-for="l in otherMainLocations" :key="l.slug">
              <router-link :to="`/${l.slug}`">{{ l.title }}</router-link>
            </li>
          </ul>
        </div>
        
        <div class="sidebar-widget contact-promo">
          <h3>Bölgenizde Tesisatçı Çağırın</h3>
          <p>Hemen arayın, en kısa sürede adresinize gelelim.</p>
          <a :href="`tel:${generalInfo.phoneRaw}`" class="promo-btn">{{ generalInfo.phone }}</a>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { generateLocationContent, mainLocations, subLocations, generalInfo } from '../data/content.js';

const props = defineProps({
  location: {
    type: Object,
    required: true
  }
});

const generatedContent = computed(() => {
  const pureName = props.location.name.split(' Mah.')[0]; // just get the core name
  return generateLocationContent(pureName);
});

const relatedSubLocations = computed(() => {
  if (props.location.isMain) {
    return subLocations.filter(sl => sl.parent === props.location.slug);
  }
  return [];
});

const otherMainLocations = computed(() => {
  return mainLocations.filter(m => m.slug !== props.location.slug);
});

// Format newlines into <br> for better readability
const formatText = (text) => {
  if (!text) return '';
  return text.replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>');
};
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
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 50px;
  padding: 60px 15px;
}
.content-section {
  margin-bottom: 40px;
}
.content-section h2 {
  font-size: 1.8rem;
  color: #0b1c3a;
  margin-bottom: 20px;
  position: relative;
  padding-bottom: 10px;
}
.content-section h2::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 50px;
  height: 3px;
  background-color: #0ea5e9;
}
.content-section p {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #4b5563;
}
.sub-locations-section {
  margin-top: 50px;
  background: #f9fafb;
  padding: 30px;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
}
.sub-locations-section h2 {
  font-size: 1.5rem;
  color: #0b1c3a;
  margin-bottom: 20px;
}
.locations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 15px;
}
.sub-location-link {
  display: block;
  background: #fff;
  padding: 12px 15px;
  border-radius: 6px;
  text-decoration: none;
  color: #374151;
  font-weight: 500;
  border: 1px solid #f3f4f6;
  transition: all 0.2s;
}
.sub-location-link:hover {
  border-color: #0ea5e9;
  color: #0ea5e9;
  transform: translateX(5px);
}

.sidebar-widget {
  background: #fff;
  border-radius: 10px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.05);
  border: 1px solid #f9fafb;
}
.sidebar-widget h3 {
  font-size: 1.4rem;
  color: #0b1c3a;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #f3f4f6;
}
.location-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.location-list li {
  margin-bottom: 15px;
}
.location-list a {
  text-decoration: none;
  color: #4b5563;
  font-weight: 600;
  display: block;
  padding: 8px 0;
  transition: color 0.3s, padding-left 0.3s;
}
.location-list a:hover {
  color: #0ea5e9;
  padding-left: 10px;
}
.contact-promo {
  text-align: center;
  background-color: #0b1c3a;
  color: #fff;
}
.contact-promo h3 {
  color: #fff;
  border-bottom-color: rgba(255,255,255,0.1);
}
.promo-btn {
  display: inline-block;
  background-color: #0ea5e9;
  color: #fff;
  padding: 12px 25px;
  border-radius: 5px;
  text-decoration: none;
  font-weight: bold;
  font-size: 1.1rem;
  margin-top: 15px;
  transition: background-color 0.3s;
}
.promo-btn:hover {
  background-color: #0284c7;
}

@media (max-width: 992px) {
  .main-content {
    grid-template-columns: 1fr;
  }
}
</style>
