<script setup lang="ts">
const { prefersReducedMotion } = useReducedMotion()

// Blob path keyframes for morphing animation
// Each blob has 3-4 organic shapes that it morphs between

const blob1Paths = [
  'M45.2,-51.1C57.3,-40.1,64.9,-24.1,67.4,-7.1C70,9.9,67.4,27.8,57.6,40.1C47.7,52.4,30.5,59,12.8,62.1C-4.9,65.3,-23.1,65,-38.6,57.1C-54.1,49.2,-66.9,33.7,-71.1,16.1C-75.3,-1.5,-70.9,-21.1,-60.3,-35.1C-49.7,-49.1,-32.8,-57.5,-15.5,-60.2C1.7,-62.9,33.1,-62.1,45.2,-51.1Z',
  'M42.7,-47.9C55.5,-36.8,66,-23.1,69.2,-7.3C72.5,8.5,68.5,26.5,58.3,39.9C48.2,53.2,31.9,62,14.1,66.4C-3.7,70.8,-23,70.8,-38.7,62.9C-54.4,55,-66.5,39.2,-71.3,21.5C-76.1,3.8,-73.6,-15.8,-64.1,-30.7C-54.6,-45.6,-38.1,-55.8,-21.9,-60.5C-5.7,-65.3,10.1,-64.6,25.1,-59.2C40.1,-53.8,54.4,-43.7,42.7,-47.9Z',
  'M48.9,-55.4C62.5,-44.5,72.2,-28.4,74.8,-11.3C77.4,5.8,72.9,23.9,62.6,37.7C52.3,51.4,36.2,60.8,18.8,66C1.4,71.2,-17.3,72.2,-33.7,66C-50.1,59.8,-64.2,46.4,-71.2,29.7C-78.2,13,-78.1,-7,-70.8,-23.2C-63.5,-39.4,-49,-51.8,-34,-60.1C-19,-68.4,-3.5,-72.6,11.5,-71.1C26.5,-69.6,53,-57.4,48.9,-55.4Z',
]

const blob2Paths = [
  'M39.5,-48.9C50.9,-38.2,59.5,-25.7,63.7,-11.1C67.9,3.5,67.7,20.2,60.5,33.6C53.3,47,39.1,57.1,23.5,62.5C7.8,67.9,-9.4,68.5,-25.3,63.2C-41.2,57.9,-55.8,46.6,-64.1,31.7C-72.4,16.8,-74.4,-1.8,-69.4,-18.3C-64.4,-34.8,-52.5,-49.2,-38.4,-59.2C-24.3,-69.2,-8.2,-74.8,4.8,-71.4C17.8,-68,28.1,-55.6,39.5,-48.9Z',
  'M36.4,-42.8C47.9,-32.6,58.3,-22.2,62.6,-9.2C66.9,3.9,65.1,19.5,57.3,32.1C49.4,44.7,35.6,54.2,20.1,59.8C4.5,65.4,-12.7,67,-28.1,61.7C-43.5,56.4,-57.1,44.2,-64.6,28.8C-72.1,13.5,-73.5,-5,-68.1,-21.2C-62.7,-37.4,-50.5,-51.3,-36.5,-60.8C-22.5,-70.3,-6.6,-75.5,5.8,-72.4C18.2,-69.3,24.9,-58,36.4,-42.8Z',
  'M44.1,-52.1C56.7,-42.2,66.2,-28.4,69.9,-13C73.6,2.4,71.6,19.3,63.5,33C55.4,46.7,41.3,57.2,25.6,63.1C9.9,69,-7.5,70.3,-23.5,65.6C-39.6,60.9,-54.4,50.2,-63.2,35.6C-72,21,-74.8,2.6,-70.8,-13.8C-66.8,-30.2,-56,-44.6,-42.5,-54.2C-29,-63.8,-12.8,-68.6,2.2,-67.8C17.2,-67,31.5,-60.6,44.1,-52.1Z',
]

const blob3Paths = [
  'M32.8,-38.9C43.2,-29.6,52.7,-19.7,57.1,-7C61.5,5.7,60.8,21.1,53.3,32.8C45.9,44.5,31.6,52.4,16.2,57.1C0.8,61.8,-15.7,63.3,-30.5,58.1C-45.3,52.9,-58.4,41,-65.3,25.6C-72.2,10.2,-72.9,-8.7,-66.2,-24.4C-59.5,-40.1,-45.4,-52.6,-30.6,-60.5C-15.8,-68.4,-0.2,-71.7,12.1,-67.5C24.4,-63.3,48.8,-51.7,32.8,-38.9Z',
  'M28.5,-33.5C38.6,-24.8,49.4,-16.8,54.2,-5.4C59,6,57.8,20.8,50.3,32.2C42.8,43.6,29,51.5,14.1,55.9C-0.8,60.3,-16.8,61.2,-30.8,55.6C-44.8,50,-56.7,37.8,-62.3,23.1C-67.9,8.4,-67.1,-8.8,-60.5,-23.1C-53.9,-37.4,-41.4,-48.8,-28.1,-56.6C-14.8,-64.4,-0.8,-68.6,10.4,-65.4C21.6,-62.2,43.2,-51.6,28.5,-33.5Z',
  'M35.6,-42.6C46.3,-33.5,55.5,-23,59.6,-10.1C63.7,2.8,62.6,18.1,55.5,30.3C48.4,42.5,35.2,51.6,20.6,57C6,62.4,-10,64.1,-24.7,59.8C-39.4,55.5,-52.9,45.2,-61,31.3C-69.1,17.4,-71.8,-0.1,-67.3,-15.3C-62.8,-30.5,-51.1,-43.4,-37.8,-52C-24.5,-60.6,-9.6,-64.9,2.4,-64.3C14.4,-63.7,28.8,-58.2,35.6,-42.6Z',
]
</script>

<template>
  <div :class="[$style.container, prefersReducedMotion && $style.reduced]" aria-hidden="true">
    <!-- Primary blob (pink/coral) -->
    <svg
      :class="[$style.blob, $style.blob1]"
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path fill="var(--primary)" transform="translate(100 100)">
        <template v-if="!prefersReducedMotion">
          <animate
            attributeName="d"
            :values="blob1Paths.join(';') + ';' + blob1Paths[0]"
            dur="20s"
            repeatCount="indefinite"
            calcMode="spline"
            keySplines="0.4 0 0.2 1; 0.4 0 0.2 1; 0.4 0 0.2 1"
          />
        </template>
        <set v-else :attributeName="'d'" :to="blob1Paths[0]" />
      </path>
    </svg>

    <!-- Secondary blob (green/teal) -->
    <svg
      :class="[$style.blob, $style.blob2]"
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path fill="var(--secondary)" transform="translate(100 100)">
        <template v-if="!prefersReducedMotion">
          <animate
            attributeName="d"
            :values="blob2Paths.join(';') + ';' + blob2Paths[0]"
            dur="25s"
            repeatCount="indefinite"
            calcMode="spline"
            keySplines="0.4 0 0.2 1; 0.4 0 0.2 1; 0.4 0 0.2 1"
          />
        </template>
        <set v-else :attributeName="'d'" :to="blob2Paths[0]" />
      </path>
    </svg>

    <!-- Accent blob (gold/yellow) -->
    <svg
      :class="[$style.blob, $style.blob3]"
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path fill="var(--win)" transform="translate(100 100)">
        <template v-if="!prefersReducedMotion">
          <animate
            attributeName="d"
            :values="blob3Paths.join(';') + ';' + blob3Paths[0]"
            dur="22s"
            repeatCount="indefinite"
            calcMode="spline"
            keySplines="0.4 0 0.2 1; 0.4 0 0.2 1; 0.4 0 0.2 1"
          />
        </template>
        <set v-else :attributeName="'d'" :to="blob3Paths[0]" />
      </path>
    </svg>
  </div>
</template>

<style module>
.container {
  position: fixed;
  inset: 0;
  z-index: -3;
  overflow: hidden;
  pointer-events: none;
  /* GPU acceleration for mobile */
  transform: translateZ(0);
  will-change: transform;
}

.blob {
  position: absolute;
  opacity: 0.15;
  filter: blur(40px);
  /* GPU acceleration */
  transform: translateZ(0);
  will-change: transform;
}

/* Mobile-first: smaller blobs on mobile */
.blob1 {
  width: 280px;
  height: 280px;
  top: -10%;
  left: -15%;
  animation: float1 30s ease-in-out infinite;
}

.blob2 {
  width: 320px;
  height: 320px;
  bottom: -15%;
  right: -20%;
  animation: float2 35s ease-in-out infinite;
}

.blob3 {
  width: 200px;
  height: 200px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: float3 28s ease-in-out infinite;
}

/* Floating animations - subtle movement */
@keyframes float1 {
  0%, 100% {
    transform: translate(0, 0) rotate(0deg);
  }
  25% {
    transform: translate(10%, 5%) rotate(5deg);
  }
  50% {
    transform: translate(5%, 10%) rotate(-3deg);
  }
  75% {
    transform: translate(-5%, 5%) rotate(2deg);
  }
}

@keyframes float2 {
  0%, 100% {
    transform: translate(0, 0) rotate(0deg);
  }
  25% {
    transform: translate(-8%, -5%) rotate(-4deg);
  }
  50% {
    transform: translate(-5%, -10%) rotate(3deg);
  }
  75% {
    transform: translate(5%, -5%) rotate(-2deg);
  }
}

@keyframes float3 {
  0%, 100% {
    transform: translate(-50%, -50%) scale(1) rotate(0deg);
  }
  33% {
    transform: translate(-45%, -55%) scale(1.05) rotate(5deg);
  }
  66% {
    transform: translate(-55%, -45%) scale(0.95) rotate(-5deg);
  }
}

/* Tablet: larger blobs */
@media (min-width: 480px) {
  .blob1 {
    width: 350px;
    height: 350px;
  }
  
  .blob2 {
    width: 400px;
    height: 400px;
  }
  
  .blob3 {
    width: 280px;
    height: 280px;
  }
}

/* Desktop: even larger */
@media (min-width: 768px) {
  .blob {
    opacity: 0.12;
    filter: blur(50px);
  }
  
  .blob1 {
    width: 500px;
    height: 500px;
    top: -15%;
    left: -10%;
  }
  
  .blob2 {
    width: 550px;
    height: 550px;
    bottom: -20%;
    right: -15%;
  }
  
  .blob3 {
    width: 350px;
    height: 350px;
  }
}

/* Large screens */
@media (min-width: 1024px) {
  .blob1 {
    width: 600px;
    height: 600px;
  }
  
  .blob2 {
    width: 700px;
    height: 700px;
  }
  
  .blob3 {
    width: 450px;
    height: 450px;
  }
}

/* Reduced motion: static blobs, no animation */
.reduced .blob {
  animation: none !important;
  opacity: 0.08;
}

.reduced .blob1 {
  transform: translate(0, 0);
}

.reduced .blob2 {
  transform: translate(0, 0);
}

.reduced .blob3 {
  transform: translate(-50%, -50%);
}

/* Respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  .blob {
    animation: none !important;
  }
}
</style>
