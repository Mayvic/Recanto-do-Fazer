<script setup lang="ts">
import homeImage from '../../assets/images/home1.png'

withDefaults(defineProps<{ alt?: string }>(), {
  alt: 'Imagem da escola Recanto do Fazer',
})
</script>

<template>
  <div class="art-card">
    <img class="school-image" :src="homeImage" :alt="alt">
  </div>
</template>
