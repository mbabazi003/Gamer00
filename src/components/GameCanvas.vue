<template>
  <div class="game-wrapper">
    <canvas ref="canvas"></canvas>

    <div v-if="gameOver" class="game-over">
      <h2>Game Over</h2>
      <p>Your score: {{ score }}</p>
      <button @click="restartGame">Play Again</button>
    </div>

    <div v-else-if="paused" class="pause-overlay">
      <h2>Paused</h2>
      <p>Press Spacebar to continue</p>
    </div>
  </div>
</template>

<script>
export default {
  emits: ["stats-change"],

  data() {
    return {
      x: 100,
      y: 350,
      speed: 25,
      enemyX: 700,
      enemyY: 350,
      score: 0,
      health: 100,
      animationId: null,
      lastFrameTime: 0,
      scoreAccumulator: 0,
      hitCooldown: false,
      gameOver: false,
      paused: false,
      canvas: null,
      ctx: null,
      keydownHandler: null,
    };
  },

  mounted() {
    this.canvas = this.$refs.canvas;
    this.ctx = this.canvas.getContext("2d");

    this.canvas.width = 800;
    this.canvas.height = 500;

    this.keydownHandler = (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        this.togglePause();
        return;
      }

      if (this.gameOver || this.paused) {
        return;
      }

      if (e.key === "ArrowLeft") this.x -= this.speed;
      if (e.key === "ArrowRight") this.x += this.speed;
      if (e.key === "ArrowUp") this.y -= this.speed;
      if (e.key === "ArrowDown") this.y += this.speed;

      this.keepPlayerInBounds();
    };

    window.addEventListener("keydown", this.keydownHandler);
    this.startLoop();
  },

  beforeUnmount() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }

    if (this.keydownHandler) {
      window.removeEventListener("keydown", this.keydownHandler);
    }
  },

  methods: {
    emitStats() {
      const enemyNearby =
        Math.abs(this.enemyX - this.x) < 120 &&
        Math.abs(this.enemyY - this.y) < 120;

      this.$emit("stats-change", {
        health: this.health,
        score: this.score,
        enemyNearby,
        gameOver: this.gameOver,
        paused: this.paused,
      });
    },

    draw() {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      this.ctx.fillStyle = "lightblue";
      this.ctx.fillRect(0, 0, 800, 500);

      this.ctx.fillStyle = "green";
      this.ctx.fillRect(0, 450, 800, 50);

      this.ctx.fillStyle = "blue";
      this.ctx.fillRect(this.x, this.y, 50, 50);

      this.ctx.fillStyle = "red";
      this.ctx.fillRect(this.enemyX, this.enemyY, 50, 50);

      this.ctx.fillStyle = "black";
      this.ctx.font = "16px Arial";
      this.ctx.fillText(`Health: ${this.health}`, 10, 20);
      this.ctx.fillText(`Score: ${this.score}`, 10, 40);
    },

    update(deltaTime) {
      if (this.enemyX < this.x) {
        this.enemyX += 2;
      } else if (this.enemyX > this.x) {
        this.enemyX -= 2;
      }

      if (this.enemyY < this.y) {
        this.enemyY += 2;
      } else if (this.enemyY > this.y) {
        this.enemyY -= 2;
      }

      if (
        Math.abs(this.enemyX - this.x) < 40 &&
        Math.abs(this.enemyY - this.y) < 40 &&
        !this.hitCooldown
      ) {
        this.health -= 2;
        this.hitCooldown = true;

        setTimeout(() => {
          this.hitCooldown = false;
        }, 500);
      }

      this.scoreAccumulator += deltaTime;

      while (this.scoreAccumulator >= 250) {
        this.score += 1;
        this.scoreAccumulator -= 250;
      }

      if (this.health <= 0) {
        this.gameOver = true;
        cancelAnimationFrame(this.animationId);
        this.animationId = null;
      }

      this.emitStats();
    },

    keepPlayerInBounds() {
      this.x = Math.max(0, Math.min(this.x, 750));
      this.y = Math.max(0, Math.min(this.y, 400));
    },

    startLoop() {
      const loop = (timestamp) => {
        if (this.gameOver) {
          return;
        }

        if (this.paused) {
          this.lastFrameTime = 0;
          this.draw();
          this.animationId = requestAnimationFrame(loop);
          return;
        }

        if (!this.lastFrameTime) {
          this.lastFrameTime = timestamp;
        }

        const deltaTime = timestamp - this.lastFrameTime;
        this.lastFrameTime = timestamp;

        this.update(deltaTime);
        this.draw();
        this.animationId = requestAnimationFrame(loop);
      };

      this.draw();
      this.emitStats();
      this.animationId = requestAnimationFrame(loop);
    },

    togglePause() {
      if (this.gameOver) {
        return;
      }

      this.paused = !this.paused;
      this.lastFrameTime = 0;
      this.emitStats();
    },

    restartGame() {
      if (this.animationId) {
        cancelAnimationFrame(this.animationId);
      }

      this.x = 100;
      this.y = 350;
      this.enemyX = 700;
      this.enemyY = 350;
      this.score = 0;
      this.lastFrameTime = 0;
      this.scoreAccumulator = 0;
      this.health = 100;
      this.hitCooldown = false;
      this.gameOver = false;
      this.paused = false;

      this.emitStats();
      this.startLoop();
    },
  },
};
</script>

<style scoped>
.game-wrapper {
  position: relative;
  width: 800px;
  height: 500px;
  margin: 0 auto;
}

canvas {
  border: 1px solid black;
  display: block;
  background: #fff;
}

.game-over {
  position: absolute;
  top: 0;
  left: 0;
  color: white;
  width: 800px;
  height: 500px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: rgba(0, 0, 0, 0.8);
}

.pause-overlay {
  position: absolute;
  top: 0;
  left: 0;
  color: white;
  width: 800px;
  height: 500px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: rgba(0, 0, 0, 0.45);
}

button {
  padding: 10px 20px;
  cursor: pointer;
}
</style>
