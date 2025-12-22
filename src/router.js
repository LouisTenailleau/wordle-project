import { createWebHistory, createRouter } from "vue-router";
import Game from "@/components/Game.vue";
import Home from "@/components/Home.vue";
import Stats from "@/components/Stats.vue";
import Defeat from "@/components/Defeat.vue";
import GameOver from "@/components/GameOver.vue";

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
    },
    {
        path: '/defeat',
        name: "Defeat",
        component: Defeat
    },
    {
        path: '/gameover',
        name: "GameOver",
        component: GameOver
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
