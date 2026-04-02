<template>
  <footer class="app-footer">
    <div class="container footer-grid">
      <div class="footer-widget">
        <h3>Hakkımızda</h3>
        <p>{{ generalInfo.footerAbout }}</p>
      </div>

      <div class="footer-widget">
        <h3>İletişim</h3>
        <ul class="contact-list">
          <li>
            <a :href="`mailto:${generalInfo.email}`">Bize Mail Gönderin.</a>
          </li>
          <li>
            <a :href="`tel:${generalInfo.phoneRaw}`">Tel: {{ generalInfo.phoneRaw }}</a>
          </li>
          <li>
            <a :href="generalInfo.googleMapsLink" target="_blank" rel="noopener noreferrer">Adresimiz</a>
          </li>
        </ul>
      </div>

      <div class="footer-widget">
        <h3>Adres</h3>
        <address>{{ generalInfo.address }}</address>
        <p style="margin-top:20px; font-style: italic; color:#ccc;">
          {{ generalInfo.footerContactText }}
        </p>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">
        &copy; {{ new Date().getFullYear() }} Güven Tesisat. Tüm Hakları Saklıdır.
      </div>
    </div>
  </footer>
</template>

<script setup>
import { generalInfo } from '../../data/content.js';
</script>

<style scoped>
.app-footer {
  background-color: #0b1c3a;
  color: #fff;
  padding-top: 50px;
}
.footer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 40px;
  padding-bottom: 40px;
}
.footer-widget h3 {
  font-size: 1.4rem;
  margin-bottom: 20px;
  position: relative;
  padding-bottom: 10px;
}
.footer-widget h3::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 40px;
  height: 3px;
  background-color: #0ea5e9;
}
.footer-widget p {
  line-height: 1.8;
  color: #d1d5db;
}
.contact-list {
  list-style: none;
  padding: 0;
}
.contact-list li {
  margin-bottom: 15px;
}
.contact-list a {
  color: #d1d5db;
  text-decoration: none;
  transition: color 0.3s;
}
.contact-list a:hover {
  color: #0ea5e9;
}
address {
  font-style: normal;
  line-height: 1.8;
  color: #d1d5db;
}
.footer-bottom {
  background-color: #061124;
  padding: 20px 0;
  text-align: center;
  font-size: 0.9rem;
  color: #9ca3af;
}
</style>
