<script setup>
import { ref, onMounted } from 'vue';
import capitalApi from '@/api';

const loading = ref(true)
const countries = ref([])

const fetchCountries = async () => {
    try {
        const response = await capitalApi.getCountriesAndCapital()
        countries.value = response.data.data
    } catch (error) {
        console.log(error)
    } finally {
        loading.value = false
    }
};

onMounted(() => {
    fetchCountries()
})
</script>

<template>
    <div>
        <h1>Countries and Capital Lists</h1>

        <div v-if="loading">
            <h1>Reloading Data</h1>
        </div>

        <ul v-else>
            <li v-for="country in countries" :key="country.id">
                {{ country.name }} - {{ country.capital }}
            </li>
        </ul>
    </div>
</template>