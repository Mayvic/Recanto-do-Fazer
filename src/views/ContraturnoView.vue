<script setup lang="ts">
import { useHead } from '@unhead/vue'
import SchoolImage from '../components/common/SchoolImage.vue'
import { contraturno } from '../data/turmas'
import { SCHOOL_NAME, SCHOOL_TAGLINE, WHATSAPP_URL } from '../data/contatos'
import { canonicalHead } from '../data/seo'

useHead({
  htmlAttrs: { lang: 'pt-BR' },
  title: `Contraturno | ${SCHOOL_NAME}`,
  link: canonicalHead('/contraturno'),
  meta: [{ name: 'description', content: `Conheça as atividades de contraturno para alunos do Fundamental I na ${SCHOOL_NAME}, ${SCHOOL_TAGLINE.toLowerCase()}.` }],
})
</script>

<template>
  <div class="content-page">
    <section class="page-hero">
      <div class="container page-hero-grid">
        <div>
          <span class="eyebrow"><i class="ri-sparkling-line" aria-hidden="true"></i> Aprender também é experimentar</span>
          <h1>Contraturno para <em>ampliar descobertas.</em></h1>
          <p>As atividades de contraturno convidam os alunos do Fundamental a explorar novos interesses, criar, movimentar o corpo e aprender em grupo.</p>
          <p class="page-claim">{{ SCHOOL_TAGLINE }}.</p>
        </div>
        <div class="page-hero-art">
          <SchoolImage alt="Espaço da escola Recanto do Fazer para atividades de contraturno" />
        </div>
      </div>
    </section>

    <section class="section-pad contraturno-activities-section">
      <div class="container">
        <div class="section-heading">
          <span class="eyebrow">Atividades para o Fundamental</span>
          <h2>Tempo para aprender, <em>criar e se movimentar.</em></h2>
          <p>Cada proposta oferece uma experiência diferente, sempre com atenção à participação, ao interesse e ao ritmo das crianças.</p>
        </div>
        <div class="contraturno-activities">
          <article v-for="(atividade, index) in contraturno" :key="atividade.name" class="contraturno-activity-card" :class="`activity-tone-${index % 5}`">
            <div class="contraturno-activity-image">
              <SchoolImage :alt="`Imagem da escola para ilustrar a aula de ${atividade.name}`" />
            </div>
            <div class="contraturno-activity-copy">
              <div class="contraturno-activity-heading">
                <span class="contraturno-activity-icon"><i :class="atividade.icon" aria-hidden="true"></i></span>
                <div>
                  <span class="eyebrow">Atividade 0{{ index + 1 }}</span>
                  <h3>{{ atividade.name }}</h3>
                </div>
              </div>
              <p>{{ atividade.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section-pad contraturno-cta">
      <div class="container distinction-card">
        <span class="eyebrow">Quer saber mais?</span>
        <h2>Vamos encontrar novas formas de <em>aprender e explorar.</em></h2>
        <p>Consulte a equipe sobre disponibilidade, horários e detalhes das atividades.</p>
        <a class="button button-primary" :href="WHATSAPP_URL" target="_blank" rel="noreferrer">Converse com a escola <i class="ri-whatsapp-line" aria-hidden="true"></i></a>
      </div>
    </section>
  </div>
</template>
