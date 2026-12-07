<script setup lang="ts">
import { useHead } from '@unhead/vue'
import SchoolImage from '../components/common/SchoolImage.vue'
import { SCHOOL_NAME } from '../data/contatos'
import { canonicalHead } from '../data/seo'

useHead({
  htmlAttrs: { lang: 'pt-BR' },
  title: `Escola Associativa | ${SCHOOL_NAME}`,
  link: canonicalHead('/escola-associativa'),
  meta: [{ name: 'description', content: `Conheça as comissões que colaboram para construir o cotidiano da Escola Associativa ${SCHOOL_NAME}.` }],
})

const commissions = [
  { name: 'Financeira', icon: 'ri-funds-line', description: 'Acompanha o planejamento financeiro e ajuda a cuidar dos recursos necessários para a continuidade da escola.' },
  { name: 'Mídias', icon: 'ri-megaphone-line', description: 'Colabora com a comunicação da comunidade e com a apresentação das iniciativas da escola.' },
  { name: 'Cantina', icon: 'ri-cup-line', description: 'Apoia a organização da cantina e os momentos de alimentação e convivência em encontros escolares.' },
  { name: 'Bazar', icon: 'ri-store-2-line', description: 'Organiza ações de bazar que podem reunir a comunidade e contribuir com os projetos da escola.' },
  { name: 'Manutenção e Segurança', icon: 'ri-tools-line', description: 'Ajuda a cuidar dos espaços, identificar necessidades de manutenção e promover ambientes acolhedores e seguros.' },
  { name: 'Eventos Culturais', icon: 'ri-calendar-event-line', description: 'Colabora na preparação de encontros e celebrações culturais que fortalecem os vínculos da comunidade.' },
  { name: 'Jardim e Horta', icon: 'ri-plant-line', description: 'Cuida dos espaços verdes e aproxima a comunidade dos ciclos de plantio, cultivo e colheita.' },
  { name: 'Coral', icon: 'ri-music-2-line', description: 'Cultiva a experiência musical coletiva e contribui com momentos de canto e encontro.' },
  { name: 'Matrículas', icon: 'ri-user-add-line', description: 'Acolhe famílias interessadas e ajuda a orientar os primeiros passos para conhecer e ingressar na escola.' },
]
</script>

<template>
  <div class="content-page">
    <section class="page-hero">
      <div class="container page-hero-grid">
        <div>
          <span class="eyebrow"><i class="ri-group-line" aria-hidden="true"></i> Uma comunidade que faz junto</span>
          <h1>Escola Associativa: <em>crescemos em comunidade.</em></h1>
          <p>Uma escola também é construída pelos vínculos e pelas mãos de quem participa dela. As comissões representam diferentes frentes de colaboração no cotidiano da comunidade.</p>
          <p class="page-claim">Cada galho contribui para manter viva a árvore.</p>
        </div>
        <div class="page-hero-art"><SchoolImage alt="Espaço da comunidade da Escola Recanto do Fazer" /></div>
      </div>
    </section>

    <section class="section-pad association-section">
      <div class="container">
        <div class="section-heading">
          <span class="eyebrow">A árvore da nossa comunidade</span>
          <h2>Comissões que sustentam <em>o fazer coletivo.</em></h2>
          <p>Explore os galhos para conhecer as frentes de colaboração. As atividades de cada comissão podem se organizar conforme as necessidades da escola e da comunidade.</p>
        </div>
        <div class="association-tree">
          <div class="tree-crown">
            <i class="ri-plant-fill" aria-hidden="true"></i>
            <strong>Recanto do Fazer</strong>
            <span>uma escola construída em comunidade</span>
          </div>
          <ul class="commission-tree" aria-label="Comissões da Escola Associativa">
            <li v-for="(commission, index) in commissions" :key="commission.name" :class="{ 'branch-left': index % 2 === 0, 'branch-right': index % 2 !== 0 }">
              <article class="commission-card">
                <span class="commission-leaf"><i :class="commission.icon" aria-hidden="true"></i></span>
                <div>
                  <h3>{{ commission.name }}</h3>
                  <p>{{ commission.description }}</p>
                </div>
              </article>
            </li>
          </ul>
          <div class="tree-roots"><span>Comunidade</span><span>Colaboração</span><span>Cuidado</span></div>
        </div>
      </div>
    </section>

    <section class="section-pad association-cta">
      <div class="container distinction-card">
        <span class="eyebrow">Faça parte dessa história</span>
        <h2>Uma escola viva se constrói <em>com muitas mãos.</em></h2>
        <p>Quer conhecer melhor a comunidade e as formas de participação? Converse com a equipe.</p>
        <RouterLink class="button button-primary" to="/contato">Fale com a escola <i class="ri-arrow-right-line" aria-hidden="true"></i></RouterLink>
      </div>
    </section>
  </div>
</template>
