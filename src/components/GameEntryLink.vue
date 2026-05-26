<template>
  <router-link to="/game" class="game-entry-link" aria-label="Open game">
    <span class="gamepad" aria-hidden="true">
      <span class="dpad"></span>
      <span class="buttons"></span>
    </span>
    <span class="label">Play Game</span>
  </router-link>
</template>

<script>
export default {
  name: "GameEntryLink",
};
</script>

<style scoped>
.game-entry-link {
  align-items: center;
  background: linear-gradient(135deg, #0f766e, #0a4f4a);
  border-radius: 14px;
  color: #ffffff;
  display: inline-flex;
  gap: 12px;
  padding: 0.8rem 1.15rem;
  text-decoration: none;
}

.game-entry-link:hover {
  filter: brightness(1.08);
}

.gamepad {
  align-items: center;
  background: #ffffff;
  border-radius: 12px;
  display: inline-flex;
  height: 24px;
  justify-content: space-between;
  padding: 0 6px;
  width: 36px;
}

.dpad {
  background: linear-gradient(
    to right,
    transparent 0 35%,
    #111 35% 65%,
    transparent 65% 100%
  );
  height: 12px;
  position: relative;
  width: 12px;
}

.dpad::after {
  background: linear-gradient(
    to bottom,
    transparent 0 35%,
    #111 35% 65%,
    transparent 65% 100%
  );
  content: "";
  height: 12px;
  left: 0;
  position: absolute;
  top: 0;
  width: 12px;
}

.buttons {
  background:
    radial-gradient(circle at 30% 50%, #ef4444 0 2px, transparent 2.2px),
    radial-gradient(circle at 70% 50%, #22c55e 0 2px, transparent 2.2px);
  height: 12px;
  width: 12px;
}

.label {
  font-weight: 700;
}
</style>
