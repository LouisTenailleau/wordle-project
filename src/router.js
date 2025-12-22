import { createWebHistory, createRouter } from "vue-router";
import Game from "@/components/Game.vue";
import Home from "@/components/Home.vue";
import Stats from "@/components/Stats.vue";

const routes = [
    {
        path: "/",
        name: "Home",
        component: Home,
    },
    {
        path: '/game',
        name: "Game",
        component: Game
    },
    {
        path: '/stats',
        name: "Stats",
        component: Stats
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
