<template>
<div class="info-bar">
  <p>100% Ekologiczne Produkty</p>
  <p>Darmowa Dostawa od 100zł</p>
</div>
</template>

<script setup lang="ts">

</script>

<style scoped lang="scss">
.info-bar {
  max-width: 1260px;
  margin: 0 auto;
  padding: 14px 16px;
  display: flex;
  justify-content: center;
  gap: 24px;
  color: #555;
  font-size: 0.95rem;
  flex-wrap: wrap;
  background: linear-gradient(90deg, #f5fef8 0%, #faf9f7 50%, #f5fef8 100%);
  border-top: 1px solid #e8f5e9;
  border-bottom: 1px solid #e8f5e9;
}

.info-bar p {
  margin: 0;
  font-weight: 500;
  letter-spacing: 0.3px;
}

@media (max-width: 768px) {
  .info-bar {
    gap: 16px;
    font-size: 0.9rem;
    padding: 12px 12px;
  }
}

@media (max-width: 480px) {
  .info-bar {
    padding: 10px 10px;
    gap: 10px;
    font-size: 0.85rem;
  }
}
</style>