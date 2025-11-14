<template>
<div class="search-wrapper">
    <div class="search-container">
      <div class="search-bar">
        <img src="../assets/css/photos/logo.jpg" alt="logo" />
        <p>Alle</p>
        <p class="brand-accent">Green</p>

        <div class="input-wrapper">
          <input type="text" placeholder="Szukaj produktów..." />
          <button class="search-icon" aria-label="Szukaj">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </button>
        </div>

      </div>

      <!-- Hamburger is placed outside .icons so it won't be hidden when .icons is hidden -->
      <button class="hamburger" @click="menuOpen = !menuOpen" aria-label="Menu">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div class="icons">
        <NuxtLink to="/" aria-label="Favorites">
        <img :src="`data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWhlYXJ0LWljb24gbHVjaWRlLWhlYXJ0Ij48cGF0aCBkPSJNMiA5LjVhNS41IDUuNSAwIDAgMSA5LjU5MS0zLjY3Ni41Ni41NiAwIDAgMCAuODE4IDBBNS40OSA1LjQ5IDAgMCAxIDIyIDkuNWMwIDIuMjktMS41IDQtMyA1LjVsLTUuNDkyIDUuMzEzYTIgMiAwIDAgMS0zIC4wMTlMNSAxNWMtMS41LTEuNS0zLTMuMi0zLTUuNSIvPjwvc3ZnPg==`" alt="heart"/>
        </NuxtLink>
        <NuxtLink to="/" aria-label="User">
        <img :src="`data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLXVzZXItcm91bmQtaWNvbiBsdWNpZGUtdXNlci1yb3VuZCI+PGNpcmNsZSBjeD0iMTIiIGN5PSI4IiByPSI1Ii8+PHBhdGggZD0iTTIwIDIxYTggOCAwIDAgMC0xNiAwIi8+PC9zdmc+`" alt="user" />
        </NuxtLink>
        <NuxtLink to="/" aria-label="Cart">
        <img :src="`data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLXNob3BwaW5nLWNhcnQtaWNvbiBsdWNpZGUtc2hvcHBpbmctY2FydCI+PGNpcmNsZSBjeD0iOCIgY3k9IjIxIiByPSIxIi8+PGNpcmNsZSBjeD0iMTkiIGN5PSIyMSIgcj0iMSIvPjxwYXRoIGQ9Ik0yLjA1IDIuMDVoMmwyLjY2IDEyLjQyYTIgMiAwIDAgMCAyIDEuNThoOS43OGEyIDIgMCAwIDAgMS45NS0xLjU3bDEuNjUtNy40M0g1LjEyIi8+PC9zdmc+`" alt="cart" />
        </NuxtLink>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="menuOpen" class="mobile-menu">
        <NuxtLink to="/" class="mobile-menu-item" @click="menuOpen = false">Strona główna</NuxtLink>
        <NuxtLink to="/product" class="mobile-menu-item" @click="menuOpen = false">Produkty</NuxtLink>
        <NuxtLink to="/" class="mobile-menu-item" @click="menuOpen = false">O nas</NuxtLink>
        <NuxtLink to="/" class="mobile-menu-item" @click="menuOpen = false">Kontakt</NuxtLink>
        <div class="mobile-icons">
            <NuxtLink to="/" aria-label="Favorites">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>
            </NuxtLink>
            <NuxtLink to="/" aria-label="User">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>
            </NuxtLink>
            <NuxtLink to="/" aria-label="Cart">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
            </NuxtLink>
        </div>
    </div>
</div>

</template>

<script setup lang="ts">
import { ref } from 'vue'

const menuOpen = ref(false)
</script>

<style scoped lang="scss">
.search-wrapper {
  width: 100%;
}

.search-container {
  width: 100%;
  max-width: 1260px;
  margin: 0 auto;
  padding: 18px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  background: linear-gradient(135deg, #ffffff 0%, #f8fdf9 100%);
  border-bottom: 2px solid #e8f5e9;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  position: relative;
}

.search-bar {
  display: flex;
  align-items: center;
  gap: 14px;
  flex: 1;
  width: 100%;
}

.search-bar img {
  width: 56px;
  height: 56px;
  object-fit: cover;
  border-radius: 12px;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(46, 139, 87, 0.15);
}

.search-bar p {
  font-weight: 700;
  font-size: 1.25rem;
  margin: 0;
  color: #1a1a1a;
  white-space: nowrap;
}

.search-bar .brand-accent {
  color: var(--green);
}

.input-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 8px;
  flex: 1;
  min-width: 0;
  justify-content: center;
  position: relative;
}

  .input-wrapper input {
  height: 44px;
  padding: 0 48px 0 16px; /* room for right-side icon */
  border: 1.5px solid #d0e8d8;
  outline: none;
  transition: all 0.2s ease;
  border-radius: 999px;
  font-size: 0.95rem;
  flex: 1 1 auto;
  background: #fafbfa;
  color: #1a1a1a;
}

.input-wrapper input::placeholder {
  color: #999;
}

.input-wrapper input:focus {
  border-color: var(--green);
  background: #ffffff;
  box-shadow: 0 0 0 4px rgba(46, 139, 87, 0.1);
}

.search-btn {
  height: 40px;
  padding: 0 18px;
  background: linear-gradient(135deg, var(--green) 0%, #1d6a3f 100%);
  color: #fff;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(46, 139, 87, 0.25);
  white-space: nowrap;
}

.search-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(46, 139, 87, 0.35);
}

.search-btn:active {
  transform: translateY(0);
}

.icons {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-shrink: 0;
}

.icons a {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  transition: all 0.2s ease;
  background: #f0f7f3;
}

.icons a:hover {
  background: #e0f2e9;
  transform: scale(1.08);
}

.icons img {
  width: 28px;
  height: 28px;
  cursor: pointer;
  color: var(--green);
}

.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 100;
  order: 3;
  align-self: center;
  margin-left: 8px;

  span {
    width: 28px;
    height: 3px;
    background: var(--green);
    border-radius: 2px;
    transition: all 0.3s ease;
  }

  &:hover span {
    background: #1d6a3f;
  }
}

/* Centered search icon inside input */
.search-icon {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--green);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(46,139,87,0.25);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.search-icon svg {
  stroke: #fff;
}

.search-icon:active {
  transform: translate(-50%, -50%) scale(0.98);
}

.mobile-menu {
  display: none;
  background: linear-gradient(135deg, #e8f5e9 0%, #d0e8d8 100%);
  border-top: 2px solid var(--green);
  border-bottom: 2px solid #e8f5e9;
  padding: 0;
  flex-direction: column;
  animation: slideDown 0.3s ease;
  width: 100%;
  max-width: 1260px;
  margin: 0 auto;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.mobile-menu-item {
  padding: 14px 16px;
  color: #1a1a1a;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
  transition: all 0.2s ease;
  background: linear-gradient(90deg, transparent 0%, rgba(46, 139, 87, 0.08) 100%);

  &:hover {
    background: rgba(46, 139, 87, 0.15);
    color: var(--green);
    padding-left: 20px;
  }

  &:last-of-type {
    border-bottom: none;
  }
}

.mobile-icons {
  display: flex;
  gap: 16px;
  padding: 14px 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.3);
  justify-content: center;

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    transition: all 0.2s ease;
    color: var(--green);

    svg {
      width: 24px;
      height: 24px;
    }

    &:hover {
      background: #ffffff;
      transform: scale(1.1);
    }
  }
}

@media (max-width: 768px) {
  .hamburger {
    display: flex;
    margin-left: auto; /* push to right */
  }

  .search-container {
    flex-direction: row;
    gap: 12px;
    padding: 14px 12px;
    flex-wrap: wrap;
  }

  .search-bar {
    width: 100%;
    flex-direction: row;
    order: 1;
  }

  .search-bar img {
    width: 48px;
    height: 48px;
  }

  .search-bar p {
    font-size: 1rem;
    display: none;
  }

  .brand-accent {
    display: none;
  }

  .input-wrapper {
    flex: 1;
    margin-left: 0;
    justify-content: center;
  }

  .icons {
    display: none;
  }

  .mobile-menu {
    display: flex;
  }
}

@media (max-width: 480px) {
  .hamburger {
    padding: 8px 10px;

    span {
      width: 20px;
      height: 2.5px;
    }
  }

  .search-container {
    padding: 12px 10px;
    gap: 10px;
  }

  .search-bar img {
    width: 44px;
    height: 44px;
  }

  .search-bar p {
    font-size: 0.9rem;
  }

  .input-wrapper input {
    height: 36px;
    font-size: 0.9rem;
    padding: 0 44px 0 12px; /* smaller right padding for icon */
  }

  .search-btn {
    height: 36px;
    padding: 0 12px;
    font-size: 0.9rem;
  }

  .mobile-menu-item {
    padding: 12px 14px;
    font-size: 0.9rem;
  }

  .mobile-icons {
    gap: 12px;
    padding: 12px 14px;

    a {
      width: 36px;
      height: 36px;

      svg {
        width: 20px;
        height: 20px;
      }
    }
  }
}
</style>
