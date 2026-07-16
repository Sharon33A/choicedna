import Phaser from "phaser";

export default class GameScene extends Phaser.Scene {
  constructor() {
    super("GameScene");
  }

  preload() {
    this.load.image("apple", "/assets/images/apple.png");
    this.load.image("child", "/assets/images/child.png");
    this.load.image("pregnant", "/assets/images/pregnant.png");
    this.load.image("beggar", "/assets/images/beggar.png");
    this.load.image("spark", "/assets/images/apple.png");
  }

  create() {
    const { width, height } = this.scale;

    this.cameras.main.setBackgroundColor("#1C1917");

    const child = this.add
      .image(width * 0.2, height * 0.72, "child")
      .setScale(0.25);

    const pregnant = this.add
      .image(width * 0.5, height * 0.72, "pregnant")
      .setScale(0.25);

    const beggar = this.add
      .image(width * 0.8, height * 0.72, "beggar")
      .setScale(0.25);

    const characters = [child, pregnant, beggar];

    // Idle breathing animation
    characters.forEach((character) => {
      this.tweens.add({
        targets: character,
        scale: character.scale * 1.04,
        duration: 900,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut",
      });
    });

    const apple = this.add
      .image(width * 0.5, height * 0.22, "apple")
      .setScale(0.12);

    // Floating animation
    const floatTween = this.tweens.add({
      targets: apple,
      y: apple.y - 8,
      duration: 1000,
      ease: "Sine.easeInOut",
      yoyo: true,
      repeat: -1,
    });

    apple.setInteractive({ draggable: true });

    this.input.setDraggable(apple);

    apple.on("dragstart", () => {
      floatTween.pause();
      apple.setScale(0.14);
      apple.setDepth(100);
    });

    apple.on("dragend", () => {
      apple.setScale(0.12);
    });

    const clearHighlights = () => {
      characters.forEach((c) => {
        c.clearTint();
        c.setScale(0.25);
      });
    };

    // Smooth dragging
    this.input.on(
      "drag",
      (
        _pointer: Phaser.Input.Pointer,
        gameObject: Phaser.GameObjects.Image,
        dragX: number,
        dragY: number
      ) => {
        gameObject.setPosition(dragX, dragY);
        gameObject.setDepth(100);

        clearHighlights();

        characters.forEach((target) => {
          const distance = Phaser.Math.Distance.Between(
            dragX,
            dragY,
            target.x,
            target.y
          );

          if (distance < 110) {
            target.setTint(0xffd54f);
            target.setScale(0.27);
          }
        });
      }
    );

    const targets = [child, pregnant, beggar];

    let locked = false;

    this.input.on(
      "dragend",
      async (
        _pointer: Phaser.Input.Pointer,
        gameObject: Phaser.GameObjects.Image
      ) => {
        if (locked) return;

        clearHighlights();

        let selected: Phaser.GameObjects.Image | null = null;

        for (const target of targets) {
          const distance = Phaser.Math.Distance.Between(
            gameObject.x,
            gameObject.y,
            target.x,
            target.y
          );

          if (distance < 110) {
            selected = target;
            break;
          }
        }

        // Return apple if no target selected
        if (!selected) {
          floatTween.resume();

          this.tweens.add({
            targets: gameObject,
            x: width * 0.5,
            y: height * 0.22,
            duration: 250,
            ease: "Back.Out",
          });

          return;
        }

        locked = true;

        // Snap apple to character
        this.tweens.add({
          targets: gameObject,
          x: selected.x,
          y: selected.y - 70,
          duration: 220,
          ease: "Back.Out",
        });

        // Camera shake
        this.cameras.main.shake(180, 0.006);

        // Glow selected character
        selected.setTint(0xffd54f);

        this.tweens.add({
          targets: selected,
          scale: 0.30,
          duration: 180,
          yoyo: true,
          repeat: 2,
        });

        // Particle burst
        const particles = this.add.particles(
          selected.x,
          selected.y - 60,
          "spark",
          {
            speed: { min: 80, max: 220 },
            scale: { start: 0.08, end: 0 },
            lifespan: 600,
            quantity: 20,
          }
        );

        this.time.delayedCall(700, () => {
          particles.destroy();
        });

        this.add
       .text(width / 2, 70, "✨ Choice Locked ✨", {
       fontSize: "34px",
       fontStyle: "bold",
       color: "#FBBF24",
       stroke: "#000000",
       strokeThickness: 6,
    })
      .setOrigin(0.5);

        let selectedCharacter: "child" | "pregnant" | "beggar";

        if (selected === child) {
          selectedCharacter = "child";
        } else if (selected === pregnant) {
          selectedCharacter = "pregnant";
        } else {
          selectedCharacter = "beggar";
        }

        // Show animation before moving to next screen
        this.time.delayedCall(1000, async () => {
          const { emitChoice } = await import("../utils/events");
          emitChoice(selectedCharacter);
        });
      }
    );
  }
}