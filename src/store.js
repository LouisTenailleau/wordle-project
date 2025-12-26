import { createStore } from 'vuex'

// Chargement initial des parties depuis le localStorage
function loadGamesFromStorage() {
    try {
        const raw = localStorage.getItem('motus_games')
        return raw ? JSON.parse(raw) : []
    } catch (e) {
        console.error('Erreur lors du chargement des parties depuis le localStorage', e)
        return []
    }
}

const store = createStore({
    state() {
        return {
            games: loadGamesFromStorage(), // liste des parties jouées
            gameInProgress: false // indique si une partie est en cours
        }
    },
    getters: {
        // Temps moyen de jeu en secondes
        averageGameTime(state) {
            if (!state.games.length) return 0
            const total = state.games.reduce((sum, g) => sum + (g.durationSeconds || 0), 0)
            return Math.round(total / state.games.length)
        },
        // Nombre moyen de tentatives
        averageAttempts(state) {
            if (!state.games.length) return 0
            const total = state.games.reduce((sum, g) => sum + (g.attempts || 0), 0)
            return (total / state.games.length).toFixed(1)
        },
        // Pourcentage de victoire
        winRate(state) {
            if (!state.games.length) return 0
            const wins = state.games.filter(g => g.isWin === true || g.result === 'succès').length
            return Math.round((wins / state.games.length) * 100)
        },
        // Dernier mot secret
        lastGameSecretWord(state) {
            if (!state.games.length) return ""
            return state.games[state.games.length - 1].word.toUpperCase()
        }
    },
    mutations: {
        addGame(state, game) {
            state.games.push(game)
            // Persister dans le localStorage
            try {
                localStorage.setItem('motus_games', JSON.stringify(state.games))
            } catch (e) {
                console.error('Erreur lors de la sauvegarde des parties dans le localStorage', e)
            }
        },
        setGameInProgress(state, inProgress) {
            state.gameInProgress = inProgress
        }
    }
})

export { store }
