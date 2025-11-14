<template>
<div class="nav-top">
    <ul>
        <li><NuxtLink to="/">Strona główna</NuxtLink></li>
        <li><NuxtLink to="product">Produkty</NuxtLink></li>
        <li><NuxtLink to="/">O nas</NuxtLink></li>
        <li><NuxtLink to="/">Kontakt</NuxtLink></li>
    </ul>
</div>
</template>

<script setup lang="ts">

</script>

<style scoped lang="scss">
.nav-top {
  max-width: 1260px;
  margin: 0 auto;
  padding: 14px 16px;
  background: linear-gradient(135deg, #ffffff 0%, #f8fdf9 100%);
  border-bottom: 2px solid #e8f5e9;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
}

.nav-top ul {
  list-style: none;
  display: flex;
  gap: 24px;
  align-items: center;
  margin: 0;
  padding: 0;
}

.nav-top li {
  margin: 0;
}

.nav-top a {
  text-decoration: none;
  color: #1a1a1a;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.2s ease;
  position: relative;
  padding: 4px 0;
}

.nav-top a::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--green);
  transition: width 0.3s ease;
}

.nav-top a:hover {
  color: var(--green);
}

.nav-top a:hover::after {
  width: 100%;
}

@media (max-width: 768px) {
  .nav-top {
    padding: 12px 12px;
  }

  .nav-top ul {
    gap: 18px;
  }

  .nav-top a {
    font-size: 0.95rem;
  }
}

@media (max-width: 480px) {
  .nav-top {
    padding: 10px 10px;
  }

  .nav-top ul {
    gap: 10px;
    flex-wrap: wrap;
    justify-content: center;
  }

  .nav-top a {
    font-size: 0.85rem;
  }
}
</style>