<template>
  <div class="top-bar">
    <div class="container">
      <div class="top-contacts">
        <a :href="`mailto:${generalInfo.email}`" class="top-link mail-link">
          <span class="icon">✉</span> {{ generalInfo.email }}
        </a>
        <a :href="generalInfo.whatsappLink" class="top-link whatsapp" target="_blank">
          <span class="icon">💬</span> WhatsApp
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { generalInfo } from '../../data/content.js';
</script>

<style scoped>
.top-bar {
  background-color: #0b1c3a;
  color: #fff;
  padding: 8px 0;
  font-size: 0.85rem;
}
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 15px;
  display: flex;
  justify-content: flex-end;
}
.top-contacts {
  display: flex;
  gap: 20px;
}
.top-link {
  color: #fff;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: opacity 0.3s;
}
.top-link:hover {
  opacity: 0.8;
}
.whatsapp {
  color: #25D366;
  font-weight: bold;
}

@media (max-width: 480px) {
  .container {
    justify-content: center;
  }
  .top-contacts {
    width: 100%;
    justify-content: space-between;
    gap: 10px;
  }
  .top-link {
    font-size: 0.8rem;
  }
  .mail-link {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
</style>
