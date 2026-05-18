import axios from "axios";

const api = axios.create({
    baseURL: 'https://countriesnow.space/api/v0.1',
    timeout: 10000,
    headers: {
        'Contect-Type': 'application/json'
    }
});

const capitalApi = {
    // fetch all countries and their capital
    getCountriesAndCapital() {
        return api.get('/countries/capital')
    },

    // fetch single country and capital
    getSingleCountryAndCapital() {
        return api.post('caountries/capital')
    },

    //* ------------ population ------------------

    // get cities and population data
    getCitiesAndPopulations() {
        return api.get('/countries/population/cities')
    },

    // fetch all countries and repective population
    getCountriesPopulation() {
        return api.get('/countries/population')
    },

    // fetch single country and its population data
    getSingleCountriesAndPopulation() {
        return api.post('/countries/population')
    },
    
}

export default api;