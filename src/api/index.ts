import axios from "axios";

const Api = axios.create({
    baseURL: 'https://countriesnow.space/api/v0.1',
    timeout: 10000,
    headers: {
        'Contect-Type': 'application/json'
    }
});

const capitalApi = {
    // ------------- capital --------------------
    getCountriesAndCapital() {
        return Api.get('/countries/capital')
    },

    // fetch single country and capital
    getSingleCountryAndCapital() {
        return Api.post('/countries/capital')
    },

    //* ------------ population ------------------

    filterCitiesAndPopulations() {
        return Api.post('/countries/population/cities/filter')
    },

    singleCitiesAndPopulation() {
        return Api.post('/countries/population/cities')
    },

    filterCountriesAndPopulation() {
        return Api.post('/countries/population/filter')
    },

    getSingleCitiesAndPopulation() {
        return Api.post('/countries/population/cities')
    },

    // ------------ cities ------------------

    countriesAndCities() {
        return Api.get('/countries')
    },

    citiesAndSpecifiedCountry() {
        return Api.post('/countries/cities')
    },

    citiesInAState() {
        return Api.post('/countries/state/cities')
    },
}

export default capitalApi;