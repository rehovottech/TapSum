import Boot from "../game/scene/Boot";
import Game from "../game/scene/Game";
import * as Phaser from "phaser";
import Menu from "../game/scene/Menu";
import End from "../game/scene/End";
import { Capacitor } from "@capacitor/core";

export const ConfigPhaserGame = (): Phaser.Game => {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vw  = window.innerWidth  || screen.width;
    const vh  = window.innerHeight || screen.height;

    // Whole pixels + ENVELOP: a fractional canvas under FIT left a 1px gap (white line) on the right/bottom
    let gameWidth  = Math.round(vw * dpr);
    let gameHeight = Math.round(vh * dpr);
    let mode = Phaser.Scale.ENVELOP;
    // Web centring is done by ResizePhaserGame (fitCanvasToWindow); Phaser's
    // autoCenter would add a second offset on top and push the game sideways.
    let center = Phaser.Scale.CENTER_BOTH;
    if (!Capacitor.isNativePlatform()){
        center = Phaser.Scale.NO_CENTER;
        gameWidth  = vw;
        gameHeight = vh;
        mode = Phaser.Scale.NONE;
    }

    const config: Phaser.Types.Core.GameConfig = {
        type: Phaser.AUTO,
        backgroundColor: '#eeeeee',
        seed: [ (Date.now() * Math.random()).toString() ],
        scale: {
            parent: 'phaser-game',
            autoCenter: center,
            mode: mode,
            width: gameWidth,
            height: gameHeight
        },
        scene: [
            Boot,
            Menu,
            Game,
            End
        ],
        disableContextMenu: true,
        title: "Tap Sum",
        version: '1.0.0',
        powerPreference: "default",
        fps: { target: 60, limit: 60 },
        autoRound: true,
        autoFocus: true,
        dom: {
            createContainer: true
        }
    }
return new Phaser.Game(config);
}