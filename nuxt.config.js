"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// https://nuxt.com/docs/api/configuration/nuxt-config
exports.default = defineNuxtConfig({
    compatibilityDate: '2025-03-14',
    devtools: { enabled: true },
    modules: [
        '@nuxtjs/color-mode',
        '@vueuse/nuxt',
    ],
    css: ['~/assets/css/main.css'],
    colorMode: {
        classSuffix: '',
        preference: 'dark',
        fallback: 'dark',
    },
    app: {
        baseURL: process.env.NUXT_APP_BASE_URL || '/',
        head: {
            title: 'Colégio Vencer Sempre - Sistema de Alocação',
            meta: [
                { charset: 'utf-8' },
                { name: 'viewport', content: 'width=device-width, initial-scale=1' },
                { name: 'description', content: 'Sistema de Alocação de Equipamentos' },
            ],
            link: [
                { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
                { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
                { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300..900&display=swap' },
            ],
        },
        pageTransition: { name: 'page', mode: 'out-in' },
    },
    vite: {
        plugins: [
            (await Promise.resolve().then(function () { return require('@tailwindcss/vite'); })).default(),
        ],
    },
    ssr: false,
});
