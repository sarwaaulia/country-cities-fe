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

    // ------------- specific country data --------------------
    countries() {
        return Api.get('/countries/info?returns=currency,flag,unicodeFlag,dialCode')
    },

    // ------------- location --------------------
    countriesAndPosition() {
        return Api.get('/countries/positions')
    },

    singleCountriesAndPosition() {
        return Api.post('/countries/position')
    },

    // ------------- flags --------------------

    countriesFlag() {
        return Api.get('/countries/flag/images')
    },

    // ------------- states --------------------

    countriesState() {
        return Api.get('/countries/states')
    },

    singleCountriesState    () {
        return Api.post('/countries/states')
    },
}

export default capitalApi;