<script setup lang="ts">
const { prefersReducedMotion } = useReducedMotion()
</script>

<template>
  <svg
    :class="[$style.blobSvg, prefersReducedMotion && $style.reduced]"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <defs>
      <filter id="goo">
        <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
        <feColorMatrix
          in="blur"
          mode="matrix"
          values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
          result="goo"
        />
      </filter>
    </defs>

    <g filter="url(#goo)">
      <!-- Primary blob -->
      <circle r="120" fill="var(--primary)" :cx="prefersReducedMotion ? '30%' : undefined" :cy="prefersReducedMotion ? '30%' : undefined">
        <template v-if="!prefersReducedMotion">
          <animate
            attributeName="cx"
            values="15%;45%;15%"
            dur="20s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="cy"
            values="20%;40%;20%"
            dur="15s"
            repeatCount="indefinite"
          />
        </template>
      </circle>

      <!-- Secondary blob -->
      <circle r="150" fill="var(--secondary)" :cx="prefersReducedMotion ? '55%' : undefined" :cy="prefersReducedMotion ? '45%' : undefined">
        <template v-if="!prefersReducedMotion">
          <animate
            attributeName="cx"
            values="70%;40%;70%"
            dur="25s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="cy"
            values="60%;30%;60%"
            dur="18s"
            repeatCount="indefinite"
          />
        </template>
      </circle>

      <!-- Accent blob -->
      <circle r="100" fill="var(--win)" :cx="prefersReducedMotion ? '40%' : undefined" :cy="prefersReducedMotion ? '60%' : undefined">
        <template v-if="!prefersReducedMotion">
          <animate
            attributeName="cx"
            values="50%;30%;50%"
            dur="22s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="cy"
            values="70%;50%;70%"
            dur="19s"
            repeatCount="indefinite"
          />
        </template>
      </circle>
    </g>
  </svg>
</template>

<style module>
.blobSvg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -3;
  opacity: 0.08;
  filter: blur(60px);
  pointer-events: none;
}

.reduced {
  opacity: 0.05;
}
</style>
