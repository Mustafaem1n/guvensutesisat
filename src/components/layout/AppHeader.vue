<template>
  <header class="app-header">
    <div class="container header-wrapper">
      <div class="header-content">
        <div class="logo">
          <router-link to="/" class="logo-link" style="display: flex; align-items: center; gap: 10px;">
            <img src="../../assets/images/l0g0.png" alt="Logo" style="width: 42px; height: 42px; object-fit: contain; border-radius: 10px; background: #222; padding: 2px; box-shadow: 0 2px 8px rgba(0,0,0,0.10);" />
            <span class="logo-text">GÜVEN<span class="highlight">TESİSAT</span></span>
          </router-link>
        </div>
        <nav class="desktop-nav">
          <router-link to="/hizmetlerimiz" class="nav-link">HİZMETLERİMİZ</router-link>
          <router-link to="/hakkimizda" class="nav-link">HAKKIMIZDA</router-link>
          <router-link to="/iletisim" class="nav-link">İLETİŞİM</router-link>
        </nav>
        <div class="header-right">
          <div class="header-action">
            <a :href="`tel:${generalInfo.phoneRaw}`" class="call-btn">
              <span class="icon">📞</span> <span class="btn-text">BİZİ ARAYIN</span><br class="desktop-only"/>
              <small>{{ generalInfo.phone }}</small>
            </a>
          </div>
          <button class="menu-toggle" @click="isMenuOpen = !isMenuOpen" aria-label="Toggle menu">
            <svg v-if="!isMenuOpen" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
      </div>
      
      <!-- Mobile Nav -->
      <nav class="mobile-nav" :class="{ 'is-open': isMenuOpen }">
        <router-link to="/hizmetlerimiz" class="nav-link" @click="closeMenu">HİZMETLERİMİZ</router-link>
        <router-link to="/hakkimizda" class="nav-link" @click="closeMenu">HAKKIMIZDA</router-link>
        <router-link to="/iletisim" class="nav-link" @click="closeMenu">İLETİŞİM</router-link>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue';
import { generalInfo } from '../../data/content.js';

const isMenuOpen = ref(false);

const closeMenu = () => {
  isMenuOpen.value = false;
};
</script>

<style scoped>
.app-header {
  background-color: #fff;
  border-bottom: 1px solid #eee;
  padding: 15px 0;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
}
.header-wrapper {
  display: flex;
  flex-direction: column;
}
.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}
.logo {
  flex-shrink: 0;
}
.logo-text {
  font-size: 1.8rem;
  font-weight: 900;
  color: #0b1c3a;
  text-decoration: none;
}
.logo-text .highlight {
  color: #0ea5e9;
}
.desktop-nav {
  display: flex;
  gap: 30px;
}
.nav-link {
  text-decoration: none;
  font-weight: 600;
  color: #333;
  font-size: 1rem;
  transition: color 0.3s;
}
.nav-link:hover, .nav-link.router-link-active {
  color: #0ea5e9;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 15px;
}
.call-btn {
  background-color: #0ea5e9;
  color: #fff;
  padding: 8px 20px;
  border-radius: 5px;
  text-decoration: none;
  font-weight: 700;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  line-height: 1.2;
  transition: background-color 0.3s, transform 0.2s;
}
.call-btn:hover {
  background-color: #0284c7;
  transform: translateY(-2px);
}
.call-btn small {
  font-size: 0.8rem;
  font-weight: 400;
}
.menu-toggle {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  color: #0b1c3a;
  padding: 5px;
}
.mobile-nav {
  display: none;
}
.desktop-only {
  display: inline;
}
.btn-text {
  display: inline;
}
.icon {
  display: none;
}

@media (max-width: 900px) {
  .logo-text {
    font-size: 1.5rem;
  }
}

@media (max-width: 768px) {
  .desktop-nav {
    display: none;
  }
  .menu-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .logo-text {
    font-size: 1.3rem;
  }
  .call-btn {
    padding: 8px 12px;
    flex-direction: row;
    gap: 8px;
  }
  .btn-text, .desktop-only {
    display: none;
  }
  .icon {
    display: inline;
  }
  .call-btn small {
    font-size: 1rem;
    font-weight: 600;
  }
  .mobile-nav {
    display: flex;
    flex-direction: column;
    width: 100%;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease-out, padding 0.3s ease-out;
  }
  .mobile-nav.is-open {
    max-height: 300px;
    padding-top: 15px;
    margin-top: 10px;
    border-top: 1px solid #f3f4f6;
  }
  .mobile-nav .nav-link {
    padding: 12px 10px;
    border-bottom: 1px solid #f3f4f6;
  }
  .mobile-nav .nav-link:last-child {
    border-bottom: none;
  }
}

@media (max-width: 480px) {
  .logo-text {
    font-size: 1.2rem;
  }
  .call-btn small {
    font-size: 0.9rem;
  }
}
</style>
