<template>
  <div class="contact-page">
    <div class="page-header">
      <div class="container">
        <h1>İletişim</h1>
        <p class="subtitle">Bize Ulaşın</p>
      </div>
    </div>

    <div class="container main-content">
      <div class="contact-intro">
        <p>{{ generalInfo.footerContactText }}</p>
      </div>

      <ContactWidget />

      <div class="map-container">
        <!-- Google Maps Embed placeholder to replace simple link visually -->
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3014.288251676678!2d29.1764!3d40.9080!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cac4b35bcad723%3A0xf0099d9b82391959!2sKartal%2C%20%C4%B0stanbul!5e0!3m2!1str!2str!4v1680000000000!5m2!1str!2str" 
          width="100%" 
          height="450" 
          style="border:0;" 
          allowfullscreen="" 
          loading="lazy" 
          referrerpolicy="no-referrer-when-downgrade">
        </iframe>
      </div>
    </div>
  </div>
</template>

<script setup>
import ContactWidget from '../components/ui/ContactWidget.vue';
import { generalInfo } from '../data/content.js';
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
.contact-intro {
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}
.contact-intro p {
  font-size: 1.2rem;
  line-height: 1.8;
  color: #4b5563;
  font-style: italic;
  font-weight: 500;
}
.map-container {
  margin-top: 60px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

@media (max-width: 768px) {
  .page-header {
    padding: 40px 0;
  }
  .page-header h1 {
    font-size: 2rem;
  }
  .main-content {
    padding: 40px 15px;
  }
  .map-container {
    margin-top: 40px;
  }
}
</style>
