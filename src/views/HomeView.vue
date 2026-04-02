<template>
  <div class="home-page">
    <HeroSection />
    
    <section class="services-section">
      <div class="container">
        <SectionTitle 
          title="HİZMETLERİMİZ" 
          subtitle="Tüm tesisat sorunlarınız için profesyonel, hızlı ve kalıcı çözümler üretiyoruz." 
        />
        
        <div class="services-grid">
          <ServiceCard v-for="service in services" :key="service.id" :service="service" />
        </div>
      </div>
    </section>

    <section class="about-snippet">
      <div class="container about-grid">
        <div class="about-content">
          <SectionTitle title="Hakkımızda" style="text-align: left;" />
          <p>{{ aboutContent }}</p>
          <router-link to="/hakkimizda" class="btn btn-outline-dark mt-4">Devamını Oku</router-link>
        </div>
        <div class="about-image">
          <!-- Placeholder using a professional plumbing image from unsplash -->
          <img src="../assets/images/hero.gif" alt="Güven Tesisat" />
        </div>
      </div>
    </section>

    <section class="locations-section">
      <div class="container">
        <SectionTitle 
          title="SERVİSLERİMİZ" 
          subtitle="İstanbul'un birçok noktasına hızlı servis imkanı sağlıyoruz." 
        />
        
        <div class="locations-flex">
          <LocationBadge v-for="loc in mainLocations" :key="loc.slug" :location="loc" />
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import HeroSection from '../components/ui/HeroSection.vue';
import SectionTitle from '../components/ui/SectionTitle.vue';
import ServiceCard from '../components/ui/ServiceCard.vue';
import LocationBadge from '../components/ui/LocationBadge.vue';
import { services, mainLocations, aboutContent } from '../data/content.js';
</script>

<style scoped>
.services-section {
  padding: 80px 0;
  background-color: #f9fafb;
}
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}
.about-snippet {
  padding: 80px 0;
  background-color: #fff;
}
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}
.about-content p {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #4b5563;
  margin-bottom: 20px;
  white-space: pre-line;
}
.about-image img {
  width: 100%;
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
}
.btn-outline-dark {
  display: inline-block;
  padding: 12px 25px;
  border: 2px solid #0b1c3a;
  color: #0b1c3a;
  border-radius: 5px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
}
.btn-outline-dark:hover {
  background-color: #0b1c3a;
  color: #fff;
}
.mt-4 {
  margin-top: 20px;
}
.locations-section {
  padding: 80px 0;
  background-color: #fff;
  border-top: 1px solid #f3f4f6;
}
.locations-flex {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  justify-content: center;
}

@media (max-width: 768px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .services-section,
  .about-snippet,
  .locations-section {
    padding: 60px 0;
  }
}

@media (max-width: 480px) {
  .services-section,
  .about-snippet,
  .locations-section {
    padding: 40px 0;
  }
  .services-grid {
    grid-template-columns: 1fr;
  }
}
</style>
