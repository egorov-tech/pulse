import {createRouter, createWebHistory} from 'vue-router'

const routes = [
    {
        path: '/',
        redirect: '/posts',
    },
    {
        path: '/main',
        redirect: '/posts',
    },
    {
        path: '/about',
        name: 'About',
        component: () => import('@/features/posts/pages/About.vue'),
    },
    {
        path: '/posts',
        name: 'Posts',
        component: () => import('@/features/posts/pages/PostPage.vue'),
    },
    {
        path: '/favorites',
        name: 'Favorites',
        component: () => import('@/features/posts/pages/FavoritesPage.vue'),
    },
]

const router = createRouter({
    history: createWebHistory('/pulse/'),
    routes,
})

export default router