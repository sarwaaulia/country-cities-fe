<script setup lang="ts">
// @ts-ignore: Vue component type declarations
import FetchCountriesCapital from './components/CountriesCapital.vue';
// import

const title = 'Country App';
</script>

<template>
  <div>
    <ul>
      <li>
        <router-link to="/capitals">Capitals</router-link>
      </li>
      <li>
        <router-link to="/">Home</router-link>
      </li>
      <li>
        <router-link to="/countries">countries</router-link>
      </li>
    </ul>
  </div>

<router-view/>
</template>

<style scoped>

</style>
