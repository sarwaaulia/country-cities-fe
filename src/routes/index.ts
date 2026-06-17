import { createRouter, createWebHashHistory, createWebHistory, type RouteRecordRaw } from "vue-router";

const routes: Array<RouteRecordRaw> = [
    {
        path: "/",
        name: "home",
        component: () => import ( /*webpackChunkName: "home" */ "../views/home/index.vue")
    },
    {
        path: "/capitals",
        name: "capitals",
        component: () => import ( /*webpackChunkName: "capitals" */ "../views/capitals/index.vue")
    },
    {
        path: "/countries",
        name: "countries",
        component: () => import (/*webpackChunkName: "countries" */ "../views/country/index.vue")
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router