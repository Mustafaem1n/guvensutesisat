<template>
  <section class="hero-section">
    <div class="hero-img-bg">
      <div class="hero-overlay"></div>
    </div>
    <div class="container hero-content">
      <h1 class="hero-title fade-in">7/24 Acil & Kameralı <br> İstanbul Su Tesisatçısı</h1>
      <p class="hero-subtitle slide-up">
        Kırmadan Su Kaçağı Tespiti, Robotla Tıkanıklık Açma ve Garantili Petek Temizliği.
        Anadolu Yakası'nda!
      </p>
      <div class="hero-actions slide-up" style="animation-delay: 0.3s;">
        <a :href="`tel:${generalInfo.phoneRaw}`" class="btn btn-primary">Hemen Bizi Arayın</a>
        <router-link to="/hizmetlerimiz" class="btn btn-outline">Hizmetlerimiz</router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { generalInfo } from '../../data/content.js';
</script>

<style scoped>
  .hero-section {
    position: relative;
    height: 60vh;
    min-height: 400px;
    display: flex;
    align-items: center;
    color: #fff;
    overflow: hidden;
  }
  .hero-img-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    background: url('../../assets/images/giris.png') center center/cover no-repeat;
  }
  .hero-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(11, 28, 58, 0.7);
    z-index: 1;
  }
  .hero-content {
    position: relative;
    z-index: 2;
    max-width: 800px;
  }
.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 20px;
  animation: fadeInDown 0.8s ease-out forwards;
}
.hero-subtitle {
  font-size: 1.25rem;
  line-height: 1.6;
  margin-bottom: 40px;
  opacity: 0.9;
  animation: fadeIn 1s ease-out 0.4s forwards;
}
.hero-actions {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  animation: fadeIn 1s ease-out 0.8s forwards;
}
.btn {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  padding: 15px 30px;
  border-radius: 5px;
  text-decoration: none;
  font-weight: bold;
  font-size: 1.1rem;
  transition: all 0.3s;
}
.btn-primary {
  background-color: #0ea5e9;
  color: #fff;
}
.btn-primary:hover {
  background-color: #0284c7;
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(14, 165, 233, 0.3);
}
.btn-outline {
  background-color: transparent;
  border: 2px solid #fff;
  color: #fff;
}
.btn-outline:hover {
  background-color: #fff;
  color: #0b1c3a;
  transform: translateY(-3px);
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.2rem;
  }
  .hero-subtitle {
    font-size: 1.1rem;
    margin-bottom: 30px;
  }
  .hero-actions {
    gap: 15px;
  }
  .btn {
    width: 100%;
    padding: 12px 20px;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 1.8rem;
  }
  .hero-subtitle {
    font-size: 1rem;
  }
}
</style>
