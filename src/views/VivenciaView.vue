<script setup lang="ts">
import { useHead } from '@unhead/vue'
import SchoolImage from '../components/common/SchoolImage.vue'
import { SCHOOL_NAME, SCHOOL_TAGLINE } from '../data/contatos'
import { canonicalHead } from '../data/seo'

useHead({
  htmlAttrs: { lang: 'pt-BR' },
  title: `Vivências | ${SCHOOL_NAME}`,
  link: canonicalHead('/vivencia'),
  meta: [{ name: 'description', content: `Conheça vivências de alimentação, pão, épocas do ano, horta, música, línguas, artes e natureza na ${SCHOOL_NAME}.` }],
})

const vivencias = [
  {
    title: 'Alimentação saudável',
    icon: 'ri-restaurant-line',
    description: 'Refeições com alimentos variados ajudam a criar hábitos de cuidado e momentos gostosos de convivência.',
  },
  {
    title: 'Fazer do pão',
    icon: 'ri-bread-line',
    description: 'Ao preparar pão, as crianças acompanham cada etapa, exploram ingredientes e participam de uma atividade feita em grupo.',
  },
  {
    title: 'Épocas do ano',
    icon: 'ri-calendar-event-line',
    description: 'Histórias, atividades e celebrações podem marcar o passar do ano e criar memórias compartilhadas pela comunidade.',
  },
  {
    title: 'Estações',
    icon: 'ri-sun-cloudy-line',
    description: 'Observar as mudanças de clima, luz e paisagem aproxima as crianças dos ciclos naturais de cada estação.',
  },
  {
    title: 'Horta',
    icon: 'ri-plant-line',
    description: 'Plantar e cuidar da horta permite acompanhar o crescimento das plantas e conhecer de perto de onde vêm os alimentos.',
  },
  {
    title: 'Músicas',
    icon: 'ri-music-2-line',
    description: 'Canções e brincadeiras musicais convidam a escutar, cantar e compartilhar experiências em grupo.',
  },
  {
    title: 'Línguas',
    icon: 'ri-translate-2',
    description: 'Canções, jogos e histórias são caminhos divertidos para entrar em contato com outros idiomas e culturas.',
  },
  {
    title: 'Artes',
    icon: 'ri-palette-line',
    description: 'Desenho, pintura e trabalhos manuais oferecem espaço para experimentar materiais e expressar ideias.',
  },
  {
    title: 'Natureza',
    icon: 'ri-leaf-line',
    description: 'Brincar e observar os espaços ao ar livre incentiva a curiosidade, o movimento e o cuidado com o ambiente.',
  },
]
</script>

<template>
  <div class="content-page">
    <section class="page-hero">
      <div class="container page-hero-grid">
        <div>
          <span class="eyebrow"><i class="ri-sun-cloudy-line" aria-hidden="true"></i> Aprender vivendo experiências</span>
          <h1>Vivências que fazem <em>parte da infância.</em></h1>
          <p>Na escola, o cotidiano abre espaço para cuidar, criar, cantar, explorar a natureza e descobrir o mundo com curiosidade.</p>
          <p class="page-claim">{{ SCHOOL_TAGLINE }}.</p>
        </div>
        <div class="page-hero-art">
          <SchoolImage alt="Espaço da escola Recanto do Fazer em contato com a natureza" />
        </div>
      </div>
    </section>

    <section class="section-pad vivencias-section">
      <div class="container">
        <div class="section-heading">
          <span class="eyebrow">Aprender com a cabeça, o coração e as mãos</span>
          <h2>Pequenos momentos, <em>grandes descobertas.</em></h2>
          <p>Conheça algumas experiências que podem inspirar o dia a dia das crianças.</p>
        </div>
        <div class="vivencias-grid">
          <article v-for="(vivencia, index) in vivencias" :key="vivencia.title" class="vivencia-card" :class="`vivencia-tone-${index % 5}`">
            <div class="vivencia-image">
              <SchoolImage :alt="`Imagem da escola para ilustrar ${vivencia.title.toLowerCase()}`" />
            </div>
            <div class="vivencia-copy">
              <span class="vivencia-icon"><i :class="vivencia.icon" aria-hidden="true"></i></span>
              <h3>{{ vivencia.title }}</h3>
              <p>{{ vivencia.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>
