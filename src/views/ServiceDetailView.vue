<template>
  <div class="service-detail-page">
    <div class="page-header">
      <div class="container">
        <h1>{{ service.title }}</h1>
      </div>
    </div>
    
    <div class="container main-content">
      <div class="content-body">
        <div v-for="(section, idx) in service.contentSections" :key="idx" class="content-section">
          <h2>{{ section.heading }}</h2>
          <p v-html="formatText(section.body)"></p>
        </div>
      </div>
      
      <aside class="sidebar">
        <div class="sidebar-widget">
          <h3>Diğer Hizmetlerimiz</h3>
          <ul class="service-list">
            <li v-for="s in otherServices" :key="s.id">
              <router-link :to="`/${s.slug}`">{{ s.title }}</router-link>
            </li>
          </ul>
        </div>
        
        <div class="sidebar-widget contact-promo">
          <h3>Hemen Ulaşın!</h3>
          <p>Tesisat sorunlarınız için 7/24 hizmetinizdeyiz.</p>
          <a :href="`tel:${generalInfo.phoneRaw}`" class="promo-btn">{{ generalInfo.phone }}</a>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { services, generalInfo } from '../data/content.js';

const props = defineProps({
  service: {
    type: Object,
    required: true
  }
});

const otherServices = computed(() => {
  return services.filter(s => s.id !== props.service.id);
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
.service-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.service-list li {
  margin-bottom: 15px;
}
.service-list a {
  text-decoration: none;
  color: #4b5563;
  font-weight: 600;
  display: block;
  padding: 8px 0;
  transition: color 0.3s, padding-left 0.3s;
}
.service-list a:hover {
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

@media (max-width: 768px) {
  .page-header {
    padding: 40px 0;
  }
  .page-header h1 {
    font-size: 2rem;
  }
  .main-content {
    padding: 30px 15px;
    gap: 30px;
  }
}
</style>
