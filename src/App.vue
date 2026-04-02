<script setup>
import TopBar from './components/layout/TopBar.vue'
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'
import { generalInfo } from './data/content.js'
</script>

<template>
  <div class="app-wrapper">
    <!-- <TopBar /> -->
    <AppHeader />
    
    <main class="main-container">
      <router-view />
    </main>

    <AppFooter />
    
    <a :href="generalInfo.whatsappLink" target="_blank" class="whatsapp-float">
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" width="30" height="30"><path d="M16 2.015c-7.72 0-14 6.28-14 14 0 2.455.632 4.757 1.745 6.782l-1.956 7.155 7.319-1.921c2.115 1.056 4.475 1.649 6.892 1.649 7.72 0 14-6.28 14-14 0-7.72-6.28-14-14-14zm0 25.686c-2.316 0-4.505-.597-6.44-1.636l-.462-.248-4.793 1.258 1.28-4.685-.27-.428a11.593 11.593 0 0 1-1.728-6.132c0-6.425 5.228-11.653 11.653-11.653 6.425 0 11.653 5.228 11.653 11.653 0 6.425-5.228 11.653-11.653 11.653zm6.388-8.73c-.35-.176-2.071-1.022-2.392-1.14-.32-.118-.553-.176-.787.175-.233.352-.904 1.14-1.108 1.374-.204.234-.408.263-.758.088-.35-.176-1.478-.545-2.816-1.737-1.042-.927-1.745-2.071-1.949-2.422-.204-.352-.022-.542.154-.717.157-.157.35-.41.524-.615.175-.205.233-.352.35-.586.117-.234.058-.439-.029-.615-.088-.176-.787-1.9-1.079-2.603-.284-.684-.572-.591-.787-.601-.205-.011-.439-.011-.673-.011s-.613.088-.934.439c-.321.352-1.225 1.196-1.225 2.915 0 1.719 1.254 3.38 1.429 3.615.175.234 2.467 3.765 5.978 5.28 1.5.648 2.67.925 3.585 1.183 1.503.424 2.872.364 3.945.22 1.197-.16 3.665-1.498 4.18-2.946.514-1.448.514-2.69.362-2.951-.157-.258-.566-.41-1.149-.685z" fill="#FFF" fill-rule="nonzero"/></svg>
    </a>
  </div>
</template>

<style scoped>
.app-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  position: relative;
}
.main-container {
  flex: 1;
}
.whatsapp-float {
  position: fixed;
  width: 60px;
  height: 60px;
  bottom: 40px;
  right: 40px;
  background-color: #25d366;
  color: #FFF;
  border-radius: 50px;
  text-align: center;
  font-size: 30px;
  box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  transition: transform 0.3s;
}
.whatsapp-float:hover {
  transform: scale(1.1);
  box-shadow: 2px 2px 15px rgba(0, 0, 0, 0.3);
}

@media (max-width: 768px) {
  .whatsapp-float {
    width: 50px;
    height: 50px;
    bottom: 20px;
    right: 20px;
  }
}
</style>
