<template>
  <div class="contact-widget">
    <div class="contact-item">
      <div class="contact-icon">📞</div>
      <div class="contact-info">
        <h4>BİZİ ARAYIN</h4>
        <a :href="`tel:${generalInfo.phoneRaw}`">{{ generalInfo.phone }}</a>
      </div>
    </div>
    <div class="contact-item">
      <div class="contact-icon">📱</div>
      <div class="contact-info">
        <h4>WHATSAPP</h4>
        <a :href="generalInfo.whatsappLink" target="_blank">Mesaj Gönderin</a>
      </div>
    </div>
    <div class="contact-item">
      <div class="contact-icon">✉️</div>
      <div class="contact-info">
        <h4>E-POSTA</h4>
        <a :href="`mailto:${generalInfo.email}`">{{ generalInfo.email }}</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { generalInfo } from '../../data/content.js';
</script>

<style scoped>
.contact-widget {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  margin: 40px 0;
}
.contact-item {
  display: flex;
  align-items: center;
  gap: 20px;
  background: #fff;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.05);
  border-left: 5px solid #0ea5e9;
  transition: transform 0.3s ease;
}
.contact-item:hover {
  transform: translateY(-5px);
}
.contact-icon {
  font-size: 2.5rem;
  color: #0ea5e9;
  background: #e0f2fe;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}
.contact-info h4 {
  margin: 0 0 5px 0;
  font-size: 0.9rem;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 1px;
}
.contact-info a {
  color: #0b1c3a;
  font-size: 1.2rem;
  font-weight: 700;
  text-decoration: none;
  transition: color 0.3s;
}
.contact-info a:hover {
  color: #0ea5e9;
}
</style>
