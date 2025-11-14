<template>
    <div class="filters-container">
    <div class="info-bar">
     <ul>
        <li>100% Ekologiczna</li>
        <li>Darmowa dostawa od 100zł</li>
        <li>Ekologiczne opakowania</li>
        <li>Gwarancja jakości</li>
    </ul>
    </div>
    <hr></hr>
    <h1 class="category">Kategorie</h1>
    <div class="category-bar">
        <div class="category-item">✨ Wszystkie</div>
        <div class="category-item">💄 Uroda</div>
        <div class="category-item">🏠 Dom</div>
        <div class="category-item">💚 Zdrowie</div>    
        <div class="category-item">👶 Dzieci</div>
        <div class="category-item">🍎 Spożywcze</div>
        <div class="category-item">🎀 Akcesoria</div>
    </div>
</div>
    
</template>

<script setup lang="ts">

</script>
<style scoped lang="scss">
.filters-container {
  max-width: 1260px;
  margin: 0 auto;
  padding: 20px 16px;
  background: #fafbfa;
}

.filters-container .info-bar {
  padding: 12px 0;
  background: none;
  border: none;
}

.filters-container .info-bar ul {
  list-style: none;
  display: flex;
  gap: 16px;
  justify-content: center;
  padding: 0;
  color: #666;
  margin: 0;
  flex-wrap: wrap;
}

.filters-container .info-bar li {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 500;
}

.filters-container hr {
  border: none;
  border-top: 2px solid #e8f5e9;
  margin: 18px 0;
}

.filters-container h1 {
  font-size: 1.3rem;
  margin: 20px 0 16px 0;
  color: #1a1a1a;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.category-bar {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 14px;
}

.category-item {
  padding: 11px 16px;
  background: linear-gradient(135deg, #ffffff 0%, #f5fef8 100%);
  border: 1.5px solid #d0e8d8;
  border-radius: 999px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 500;
  color: #1a1a1a;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(46, 139, 87, 0.08);
}

.category-item:hover {
  background: linear-gradient(135deg, #e8f5e9 0%, #d0e8d8 100%);
  border-color: var(--green);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(46, 139, 87, 0.15);
  color: var(--green);
}

.category-item:active {
  transform: translateY(0);
}

@media (max-width: 768px) {
  .filters-container {
    padding: 16px 12px;
  }

  .filters-container h1 {
    font-size: 1.15rem;
  }

  .category-bar {
    gap: 10px;
  }

  .category-item {
    font-size: 0.9rem;
    padding: 9px 14px;
  }

  .filters-container .info-bar ul {
    gap: 12px;
  }
}

@media (max-width: 480px) {
  .filters-container {
    padding: 12px 10px;
  }

  .filters-container h1 {
    font-size: 1rem;
    margin: 14px 0 12px 0;
  }

  .category-bar {
    gap: 8px;
  }

  .category-item {
    font-size: 0.85rem;
    padding: 8px 12px;
  }

  .filters-container .info-bar ul {
    gap: 8px;
    font-size: 0.8rem;
  }
}
</style>