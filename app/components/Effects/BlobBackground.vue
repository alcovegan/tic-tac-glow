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
}

.blob {
  position: absolute;
  border-radius: 50%;
  opacity: 0.35;
  filter: blur(20px);
  transform: translateZ(0);
  will-change: transform;
}

/* Primary blob - pink/coral */
.blob1 {
  width: 200px;
  height: 200px;
  background-color: var(--primary);
  top: -50px;
  left: -50px;
  animation: float1 20s ease-in-out infinite, morph1 15s ease-in-out infinite;
}

/* Secondary blob - green/teal */
.blob2 {
  width: 250px;
  height: 250px;
  background-color: var(--secondary);
  bottom: -80px;
  right: -60px;
  animation: float2 25s ease-in-out infinite, morph2 18s ease-in-out infinite;
}

/* Accent blob - gold/yellow */
.blob3 {
  width: 150px;
  height: 150px;
  background-color: var(--win);
  top: 40%;
  left: 60%;
  animation: float3 22s ease-in-out infinite, morph3 12s ease-in-out infinite;
}

/* Floating animations */
@keyframes float1 {
  0%, 100% { transform: translate(0, 0); }
  25% { transform: translate(30px, 40px); }
  50% { transform: translate(60px, 20px); }
  75% { transform: translate(20px, 60px); }
}

@keyframes float2 {
  0%, 100% { transform: translate(0, 0); }
  25% { transform: translate(-40px, -30px); }
  50% { transform: translate(-20px, -50px); }
  75% { transform: translate(-50px, -20px); }
}

@keyframes float3 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(-30px, 20px) scale(1.1); }
  66% { transform: translate(20px, -30px) scale(0.9); }
}

/* Morphing - blob shape changes */
@keyframes morph1 {
  0%, 100% { border-radius: 60% 40% 50% 50% / 50% 60% 40% 50%; }
  25% { border-radius: 40% 60% 60% 40% / 60% 40% 60% 40%; }
  50% { border-radius: 50% 50% 40% 60% / 40% 50% 50% 60%; }
  75% { border-radius: 60% 40% 60% 40% / 50% 60% 40% 50%; }
}

@keyframes morph2 {
  0%, 100% { border-radius: 40% 60% 50% 50% / 60% 40% 60% 40%; }
  25% { border-radius: 50% 50% 60% 40% / 50% 60% 40% 50%; }
  50% { border-radius: 60% 40% 40% 60% / 40% 50% 60% 50%; }
  75% { border-radius: 45% 55% 55% 45% / 55% 45% 55% 45%; }
}

@keyframes morph3 {
  0%, 100% { border-radius: 50% 50% 60% 40% / 60% 40% 50% 50%; }
  33% { border-radius: 40% 60% 40% 60% / 50% 50% 50% 50%; }
  66% { border-radius: 60% 40% 50% 50% / 40% 60% 60% 40%; }
}

/* Tablet */
@media (min-width: 480px) {
  .blob1 { width: 280px; height: 280px; }
  .blob2 { width: 350px; height: 350px; }
  .blob3 { width: 200px; height: 200px; }
}

/* Desktop */
@media (min-width: 768px) {
  .blob { opacity: 0.3; filter: blur(30px); }
  .blob1 { width: 400px; height: 400px; top: -100px; left: -100px; }
  .blob2 { width: 500px; height: 500px; bottom: -150px; right: -120px; }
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
}

.reduced .blob1 { border-radius: 60% 40% 50% 50% / 50% 60% 40% 50%; }
.reduced .blob2 { border-radius: 40% 60% 50% 50% / 60% 40% 60% 40%; }
.reduced .blob3 { border-radius: 50% 50% 60% 40% / 60% 40% 50% 50%; }

@media (prefers-reduced-motion: reduce) {
  .blob { animation: none !important; }
}
</style>
