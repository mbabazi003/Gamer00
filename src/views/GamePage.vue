<template>
  <section class="game-page">
    <div class="game-area">
      <GameHUD
        :health="gameStats.health"
        :score="gameStats.score"
        :enemy-nearby="gameStats.enemyNearby"
        :sound-enabled="gameSettings.soundEnabled"
        :volume="gameSettings.volume"
        :previous-scores="previousScores"
        @update-sound="updateSoundEnabled"
        @update-volume="updateVolume"
        @reset-scores="resetScores"
      />
      <GameCanvas @stats-change="updateGameStats" />
    </div>
  </section>
</template>

<script>
import GameCanvas from "@/components/GameCanvas.vue";
import GameHUD from "@/components/GameHUD.vue";

const GAME_SETTINGS_KEY = "game-settings";
const GAME_SCORES_KEY = "game-score-history";

export default {
  name: "GamePage",
  components: {
    GameCanvas,
    GameHUD,
  },
  data() {
    return {
      gameStats: {
        health: 100,
        score: 0,
        enemyNearby: false,
        gameOver: false,
      },
      gameSettings: {
        soundEnabled: true,
        volume: 70,
      },
      previousScores: [],
    };
  },
  methods: {
    updateGameStats(stats) {
      const wasGameOver = this.gameStats.gameOver;

      this.gameStats = {
        ...this.gameStats,
        ...stats,
      };

      if (!wasGameOver && this.gameStats.gameOver && this.gameStats.score > 0) {
        this.previousScores = [this.gameStats.score, ...this.previousScores].slice(0, 5);
        localStorage.setItem(GAME_SCORES_KEY, JSON.stringify(this.previousScores));
      }
    },
    updateSoundEnabled(value) {
      this.gameSettings.soundEnabled = value;
      this.saveGameSettings();
    },
    updateVolume(value) {
      this.gameSettings.volume = value;
      this.saveGameSettings();
    },
    loadGameSettings() {
      const savedGameSettings = localStorage.getItem(GAME_SETTINGS_KEY);
      const savedScores = localStorage.getItem(GAME_SCORES_KEY);

      if (savedGameSettings) {
        this.gameSettings = {
          ...this.gameSettings,
          ...JSON.parse(savedGameSettings),
        };
      }

      if (savedScores) {
        this.previousScores = JSON.parse(savedScores);
      }
    },
    resetScores() {
      this.previousScores = [];
      localStorage.removeItem(GAME_SCORES_KEY);
    },
    saveGameSettings() {
      localStorage.setItem(GAME_SETTINGS_KEY, JSON.stringify(this.gameSettings));
    },
  },
  mounted() {
    this.loadGameSettings();
  },
};
</script>

<style scoped>
.game-page {
  min-height: calc(100vh - 140px);
  padding: 1rem;
}

.game-area {
  margin: 0 auto;
  position: relative;
  width: 800px;
}
</style>
