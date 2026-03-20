class GameEngine {
    constructor() {
        this.scenes = {};
        this.currentScene = null;
        this.isRunning = false;
    }

    // Scene Management
    addScene(name, scene) {
        this.scenes[name] = scene;
    }

    switchToScene(name) {
        if (this.scenes[name]) {
            this.currentScene = this.scenes[name];
            this.currentScene.onEnter();
        }
    }

    // Game Loop
    start() {
        this.isRunning = true;
        this.gameLoop();
    }

    gameLoop() {
        if (!this.isRunning) return;
        this.update();
        this.render();
        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        if (this.currentScene) {
            this.currentScene.update();
        }
    }

    render() {
        if (this.currentScene) {
            this.currentScene.render();
        }
    }

    // Physics
    applyPhysics(entities) {
        entities.forEach(entity => {
            entity.updatePhysics();
        });
    }
}

export default GameEngine;