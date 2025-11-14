<template>
    <div class="footer">
        <p>© 2024 AlleGreen. All rights reserved.</p>
    </div>

</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">
.footer {
  max-width: 1260px;
  margin: 0 auto;
  padding: 24px 16px;
  text-align: center;
  color: #777;
  font-size: 0.9rem;
  border-top: 2px solid #e8f5e9;
  background: linear-gradient(180deg, #fafbfa 0%, #f5fef8 100%);
}

.footer p {
  margin: 0;
  font-weight: 500;
  letter-spacing: 0.3px;
}

@media (max-width: 768px) {
  .footer {
    padding: 18px 12px;
    font-size: 0.85rem;
  }
}

@media (max-width: 480px) {
  .footer {
    padding: 14px 10px;
    font-size: 0.8rem;
  }
}
</style>