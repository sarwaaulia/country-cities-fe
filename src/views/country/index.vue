<script setup lang="ts">
import { ref, onMounted } from 'vue';
import capitalApi from "@/api"

const loading = ref(true)

interface countries {
    currency: string,
    flag: string,
    unicodeFlag: string,
    dialCode: number
}

const countries = ref<countries[]>([])

const fetchCountries = async () => {
    try {
        const response = await capitalApi.countries()
        countries.value = response.data.data
    } catch (error) {
        console.log(error)
    } finally {
        loading.value = false
    }
}

onMounted(() => {
    fetchCountries()
});
</script>

<template>
    <div>
        <h1>Country Datas</h1>

        <div v-if="loading">
            <h1>Realoding Country Datas</h1>
        </div>

        <ul v-else>
            <li v-for="country in countries">
                {{ country.currency }}
                {{ country.dialCode }}
                {{ country.flag }} 
                {{ country.unicodeFlag }}
            </li>
        </ul>
    </div>
</template>