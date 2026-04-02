<template>
  <div class="about-page">
    <div class="page-header">
      <div class="container">
        <h1>Hakkımızda</h1>
        <p class="subtitle">Evinizde Güven, Tesisatta Uzman!</p>
      </div>
    </div>

    <div class="container main-content">
      <div class="about-grid">
        <div class="text-content">
          <SectionTitle title="GÜVEN TESİSAT KİMDİR?" style="text-align:left;" />
          <p class="about-text" v-html="formatText(aboutContent)"></p>
          
          <div class="features-list">
            <div class="feature-item">
              <span class="icon">✅</span>
              <div>
                <h4>Profesyonel Ekip</h4>
                <p>Yılların deneyimiyle garantili hizmet.</p>
              </div>
            </div>
            <div class="feature-item">
              <span class="icon">✅</span>
              <div>
                <h4>Hızlı Çözüm</h4>
                <p>Sorunlarınıza en kısa sürede müdahale.</p>
              </div>
            </div>
          </div>
        </div>
        <div class="image-content">
          <img src="../assets/images/hero.gif" alt="Hakkımızda" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import SectionTitle from '../components/ui/SectionTitle.vue';
import { aboutContent } from '../data/content.js';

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
  padding: 80px 15px;
}
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}
.about-text {
  font-size: 1.15rem;
  line-height: 1.9;
  color: #4b5563;
  margin-bottom: 40px;
}
.features-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.feature-item {
  display: flex;
  gap: 15px;
  align-items: flex-start;
  background: #f9fafb;
  padding: 20px;
  border-radius: 10px;
  border-left: 4px solid #0ea5e9;
}
.feature-item .icon {
  font-size: 1.5rem;
}
.feature-item h4 {
  margin: 0 0 5px 0;
  color: #0b1c3a;
  font-size: 1.1rem;
}
.feature-item p {
  margin: 0;
  color: #6b7280;
}
.image-content img {
  width: 100%;
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
}

@media (max-width: 992px) {
  .about-grid {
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
    padding: 40px 15px;
  }
  .about-grid {
    gap: 40px;
  }
  .about-text {
    font-size: 1.05rem;
  }
}
</style>
