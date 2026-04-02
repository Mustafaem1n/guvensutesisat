<template>
  <div class="service-card">
    <div class="card-image-wrapper">
      <img :src="getImagePath(service)" :alt="service.title" class="service-image" />
    </div>
    <div class="card-content">
      <h3 class="card-title">{{ service.title }}</h3>
      <p class="card-desc">{{ service.shortDesc }}</p>
      <router-link :to="`/${service.slug}`" class="read-more">Detaylı İncele <span>&rarr;</span></router-link>
    </div>
  </div>
</template>

<script setup>
defineProps({
  service: {
    type: Object,
    required: true
  }
});

const getImagePath = (service) => {
  const map = {
    'PETEK TEMİZLİĞİ': 'petektemizleme.png',
    'SU KAÇAK TESPİTİ': 'kacak.png',
    'SU TESİSATI': 'tesisat.png',
    'RÖGAR AÇMA': 'rogar.png',
    'TIKANIKLIK AÇMA': 'tikaniklik.png',
  };
  const fileName = map[service.title] || 'hero.gif';
  return new URL(`../../assets/images/${fileName}`, import.meta.url).href;
};
</script>

<style scoped>
.service-card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  border: 1px solid #f3f4f6;
  text-align: center;
  display: flex;
  flex-direction: column;
  height: 100%;
}
.service-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  border-color: #0ea5e9;
}
.card-image-wrapper {
  width: 100%;
  height: 200px;
  overflow: hidden;
}
.service-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.service-card:hover .service-image {
  transform: scale(1.1);
}
.card-content {
  padding: 30px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}
.card-title {
  font-size: 1.25rem;
  color: #0b1c3a;
  margin-bottom: 15px;
  font-weight: 700;
}
.card-desc {
  color: #6b7280;
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 30px;
  flex-grow: 1;
}
.read-more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #0ea5e9;
  font-weight: 600;
  text-decoration: none;
  font-size: 1rem;
  gap: 5px;
}
.read-more span {
  transition: transform 0.3s;
}
.service-card:hover .read-more span {
  transform: translateX(5px);
}
</style>
