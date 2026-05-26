<template>
  <div class="hud">
    <div class="hud-box">
      Health: {{ health }}
    </div>
    <div class="hud-box">
      Score: {{ score }}
    </div>
    <div class="hud-box">
      {{ enemyNearby ? 'Enemy nearby!' : 'Area looks clear' }}
    </div>
    <button
      class="game-icon-button"
      :aria-expanded="showSettings.toString()"
      aria-label="Toggle game settings"
      @click="showSettings = !showSettings"
    >
      <span class="game-icon" aria-hidden="true">
        <span class="game-icon-body">
          <span class="game-icon-dpad"></span>
          <span class="game-icon-buttons"></span>
        </span>
      </span>
      <span>{{ showSettings ? 'Hide Menu' : 'Game Menu' }}</span>
    </button>

    <div v-if="showSettings" class="hud-panel">
      <h3>Game Settings</h3>

      <label class="setting-row">
        <span>Sound</span>
        <input
          :checked="soundEnabled"
          type="checkbox"
          @change="$emit('update-sound', $event.target.checked)"
        />
      </label>

      <label class="volume-row" for="game-volume">
        <span>Volume: {{ volume }}%</span>
        <input
          id="game-volume"
          :value="volume"
          type="range"
          min="0"
          max="100"
          step="1"
          @input="$emit('update-volume', Number($event.target.value))"
        />
      </label>

      <div class="score-history">
        <h4>Previous Scores</h4>
        <p v-if="previousScores.length === 0" class="empty-state">No finished games yet.</p>
        <ul v-else>
          <li v-for="(savedScore, index) in previousScores" :key="`${savedScore}-${index}`">
            Run {{ index + 1 }}: {{ savedScore }}
          </li>
        </ul>
        <button
          class="reset-scores-button"
          type="button"
          :disabled="previousScores.length === 0"
          @click="$emit('reset-scores')"
        >
          Reset Scores
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "GameHUD",
  emits: ["update-sound", "update-volume", "reset-scores"],
  props: {
    health: {
      type: Number,
      default: 100,
    },
    score: {
      type: Number,
      default: 0,
    },
    enemyNearby: {
      type: Boolean,
      default: false,
    },
    soundEnabled: {
      type: Boolean,
      default: true,
    },
    volume: {
      type: Number,
      default: 70,
    },
    previousScores: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      showSettings: false,
    };
  },
};
</script>

<style scoped>
.hud {
  position: absolute;
  top: 10px;
  left: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 10;
}

.hud-box,
.game-icon-button,
.hud-panel {
  background: rgba(0, 0, 0, 0.6);
  color: white;
  padding: 8px 12px;
  border-radius: 8px;
  font-family: Arial, sans-serif;
  font-size: 14px;
}

.game-icon-button {
  align-items: center;
  border: 0;
  cursor: pointer;
  display: flex;
  gap: 10px;
  text-align: left;
}

.game-icon {
  display: inline-flex;
}

.game-icon-body {
  align-items: center;
  background: #ffffff;
  border-radius: 10px;
  display: flex;
  height: 18px;
  justify-content: space-between;
  padding: 0 4px;
  position: relative;
  width: 28px;
}

.game-icon-body::before,
.game-icon-body::after {
  background: #ffffff;
  content: "";
  height: 8px;
  position: absolute;
  top: 5px;
  width: 6px;
}

.game-icon-body::before {
  border-radius: 0 0 0 8px;
  left: -4px;
}

.game-icon-body::after {
  border-radius: 0 0 8px 0;
  right: -4px;
}

.game-icon-dpad {
  background: linear-gradient(
    to right,
    transparent 0 35%,
    #111 35% 65%,
    transparent 65% 100%
  );
  height: 10px;
  position: relative;
  width: 10px;
}

.game-icon-dpad::after {
  background: linear-gradient(
    to bottom,
    transparent 0 35%,
    #111 35% 65%,
    transparent 65% 100%
  );
  content: "";
  height: 10px;
  left: 0;
  position: absolute;
  top: 0;
  width: 10px;
}

.game-icon-buttons {
  background:
    radial-gradient(circle at 30% 50%, #ef4444 0 2px, transparent 2.2px),
    radial-gradient(circle at 70% 50%, #22c55e 0 2px, transparent 2.2px);
  height: 10px;
  width: 10px;
}

.hud-panel {
  display: grid;
  gap: 12px;
  min-width: 220px;
}

.hud-panel h3,
.score-history h4 {
  margin: 0;
}

.setting-row,
.volume-row {
  display: grid;
  gap: 8px;
}

.setting-row {
  align-items: center;
  grid-template-columns: 1fr auto;
}

.score-history ul {
  margin: 8px 0 0;
  padding-left: 18px;
}

.score-history li,
.empty-state {
  margin: 0;
}

.reset-scores-button {
  margin-top: 10px;
}
</style>
