<script setup lang="ts">
import { ref, onMounted } from 'vue';
import capitalApi from '@/api';

const loading = ref(true)

interface capitalCountries {
    id: number,
    name: string,
    capital: string
}

const capitals = ref<capitalCountries[]>([])

const fetchCountries = async () => {
    try {
        const response = await capitalApi.getCountriesAndCapital()
        capitals.value = response.data.data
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
            <li v-for="capital in capitals" :key="capital.id">
                {{ capital.name }} - {{ capital.capital }}
            </li>
        </ul>
    </div>
</template>