<script setup lang="ts">
const { prefersReducedMotion } = useReducedMotion()
</script>

<template>
  <div class="blob-container" :class="{ reduced: prefersReducedMotion }" aria-hidden="true">
    <!-- Primary blob -->
    <div class="blob blob1" />

    <!-- Secondary blob -->
    <div class="blob blob2" />

    <!-- Accent blob -->
    <div class="blob blob3" />
  </div>
</template>

<style scoped>
.blob-container {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  /* Isolate from main content for better performance */
  contain: strict;
}

.blob {
  position: absolute;
  border-radius: 50%;
  opacity: 0.35;
  /* Smooth theme transition */
  transition: background-color 0.4s ease-out, opacity 0.4s ease-out;
  /* GPU layer promotion - only transform, no filter in animation */
  transform: translateZ(0);
  backface-visibility: hidden;
}

/* Primary blob - pink/coral */
.blob1 {
  width: 200px;
  height: 200px;
  background-color: var(--primary);
  top: -50px;
  left: -50px;
  /* Single combined animation for better performance */
  animation: blobMove1 25s ease-in-out infinite;
}

/* Secondary blob - green/teal - left bottom */
.blob2 {
  width: 250px;
  height: 250px;
  background-color: var(--secondary);
  bottom: -80px;
  left: -60px;
  animation: blobMove2 30s ease-in-out infinite;
}

/* Accent blob - gold/yellow */
.blob3 {
  width: 150px;
  height: 150px;
  background-color: var(--win);
  top: 40%;
  left: 60%;
  animation: blobMove3 22s ease-in-out infinite;
}

/* Optimized animations - transform only (GPU accelerated) */
@keyframes blobMove1 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
    border-radius: 60% 40% 50% 50% / 50% 60% 40% 50%;
  }
  25% {
    transform: translate(30px, 40px) scale(1.05);
    border-radius: 40% 60% 60% 40% / 60% 40% 60% 40%;
  }
  50% {
    transform: translate(60px, 20px) scale(0.95);
    border-radius: 50% 50% 40% 60% / 40% 50% 50% 60%;
  }
  75% {
    transform: translate(20px, 60px) scale(1.02);
    border-radius: 60% 40% 60% 40% / 50% 60% 40% 50%;
  }
}

@keyframes blobMove2 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
    border-radius: 40% 60% 50% 50% / 60% 40% 60% 40%;
  }
  25% {
    transform: translate(40px, -30px) scale(1.03);
    border-radius: 50% 50% 60% 40% / 50% 60% 40% 50%;
  }
  50% {
    transform: translate(20px, -50px) scale(0.97);
    border-radius: 60% 40% 40% 60% / 40% 50% 60% 50%;
  }
  75% {
    transform: translate(50px, -20px) scale(1.01);
    border-radius: 45% 55% 55% 45% / 55% 45% 55% 45%;
  }
}

@keyframes blobMove3 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
    border-radius: 50% 50% 60% 40% / 60% 40% 50% 50%;
  }
  33% {
    transform: translate(-30px, 20px) scale(1.08);
    border-radius: 40% 60% 40% 60% / 50% 50% 50% 50%;
  }
  66% {
    transform: translate(20px, -30px) scale(0.92);
    border-radius: 60% 40% 50% 50% / 40% 60% 60% 40%;
  }
}

/* Tablet */
@media (min-width: 480px) {
  .blob1 { width: 280px; height: 280px; }
  .blob2 { width: 350px; height: 350px; }
  .blob3 { width: 200px; height: 200px; }
}

/* Desktop */
@media (min-width: 768px) {
  .blob { opacity: 0.3; }
  .blob1 { width: 400px; height: 400px; top: -100px; left: -100px; }
  .blob2 { width: 500px; height: 500px; bottom: -150px; left: -120px; }
  .blob3 { width: 300px; height: 300px; }
}

/* Large screens */
@media (min-width: 1024px) {
  .blob1 { width: 500px; height: 500px; }
  .blob2 { width: 600px; height: 600px; }
  .blob3 { width: 350px; height: 350px; }
}

/* Reduced motion */
.reduced .blob {
  animation: none !important;
  border-radius: 50%;
}

@media (prefers-reduced-motion: reduce) {
  .blob { animation: none !important; }
}
</style>
