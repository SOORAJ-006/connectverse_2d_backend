"use client";
import { useEffect, useRef } from "react";
import Phaser from "phaser";

export default function GamePage() {
  const gameRef = useRef<Phaser.Game | null>(null);
  const playerRef = useRef<Phaser.Physics.Arcade.Sprite | null>(null);

  useEffect(() => {
    if (gameRef.current) return; // Prevent re-initialization

    class MyGame extends Phaser.Scene {
      private player: Phaser.Physics.Arcade.Sprite | null = null;
      private cursors: Phaser.Types.Input.Keyboard.CursorKeys | null = null;
      private scene1_map: Phaser.Tilemaps.Tilemap | null = null;

      constructor() {
        super("my-game");
      }

      preload() {
        this.load.spritesheet("player", "assets/RPG_assets.png", {
          frameWidth: 16,
          frameHeight: 16,
        });
      }

      create() {

        console.log("height" , window.innerHeight);
        console.log("width" , window.innerWidth);
        

        // Create player
        this.player = this.physics.add
          .sprite(4 * 16 - 8, 3 * 16 - 8, "player", 36)
          .setScale(2) // 16x16 pixels
          .setCollideWorldBounds(true);
        playerRef.current = this.player;

        // Set up keyboard input
        this.cursors = this.input.keyboard?.createCursorKeys() ?? null;

        // Set world bounds to tilemap size
        if (this.scene1_map) {
          this.physics.world.bounds.width = this.scene1_map.widthInPixels;
          this.physics.world.bounds.height = this.scene1_map.heightInPixels;

          // Set up camera
          this.cameras.main.setBounds(
            0,
            0,
            this.scene1_map.widthInPixels,
            this.scene1_map.heightInPixels
          );
          this.cameras.main.startFollow(this.player, true, 0.8, 0.8, 0, 0); // Centered
        }

        // Create animations
        this.anims.create({
          key: "sideway",
          frames: this.anims.generateFrameNumbers("player", { frames: [37, 45, 53] }),
          frameRate: 10,
          repeat: -1,
        });
        this.anims.create({
          key: "up",
          frames: this.anims.generateFrameNumbers("player", { frames: [38, 46, 54] }),
          frameRate: 10,
          repeat: -1,
        });
        this.anims.create({
          key: "down",
          frames: this.anims.generateFrameNumbers("player", { frames: [36, 44, 52] }),
          frameRate: 10,
          repeat: -1,
        });

        // Set initial animation
        if (this.player) this.player.play("down");
      }

      update() {
        if (!this.player || !this.player.body || !this.cursors) return;

        // Reset velocity
        this.player.setVelocity(0);

        // Handle movement
        let moving = false;
        if (this.cursors.left.isDown) {
          this.player.setVelocityX(-200);
          this.player.anims.play("sideway", true);
          this.player.flipX = true;
          moving = true;
        } else if (this.cursors.right.isDown) {
          this.player.setVelocityX(200);
          this.player.anims.play("sideway", true);
          this.player.flipX = false;
          moving = true;
        }

        if (this.cursors.up.isDown) {
          this.player.setVelocityY(-200);
          this.player.anims.play("up", true);
          moving = true;
        } else if (this.cursors.down.isDown) {
          this.player.setVelocityY(200);
          this.player.anims.play("down", true);
          moving = true;
        }

        // Stop animation if not moving
        if (!moving) {
          this.player.anims.stop();
          this.player.setFrame(36); // Idle frame (down)
        }

        // Normalize diagonal movement
        if (this.player.body.velocity.x !== 0 && this.player.body.velocity.y !== 0) {
          const speed = 200 / Math.sqrt(2); // Consistent diagonal speed
          this.player.setVelocityX(this.player.body.velocity.x > 0 ? speed : -speed);
          this.player.setVelocityY(this.player.body.velocity.y > 0 ? speed : -speed);
        }
      }
    }

    // Phaser game configuration
    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#222222",
      physics: {
        default: "arcade",
        arcade: { debug: false },
      },
      scene: MyGame,
      parent: "game-container",
      pixelArt: true,
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
    };

    gameRef.current = new Phaser.Game(config);

    // Cleanup on unmount
    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
        playerRef.current = null;
      }
    };
  }, []);

  return <div id="game-container" style={{ width: "100%", height: "100vh" }} />;
}