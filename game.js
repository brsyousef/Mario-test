// ===== game.js (Part 1) =====

const config = {
    type: Phaser.AUTO,
    width: 960,
    height: 540,

    physics: {
        default: "arcade",
        arcade: {
            gravity: { y: 900 },
            debug: false
        }
    },

    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

const game = new Phaser.Game(config);

let player;
let cursors;
let platforms;
let coins;
let enemy;
let flag;
let score = 0;
let scoreText;

function preload() {

    this.load.image(
        "sky",
        "https://labs.phaser.io/assets/skies/sky4.png"
    );

    this.load.image(
        "ground",
        "https://labs.phaser.io/assets/sprites/platform.png"
    );

    this.load.image(
        "coin",
        "https://labs.phaser.io/assets/sprites/gold_1.png"
    );

    this.load.image(
        "enemy",
        "https://labs.phaser.io/assets/sprites/ufo.png"
    );

    this.load.image(
        "flag",
        "https://labs.phaser.io/assets/sprites/flag.png"
    );

    this.load.spritesheet(
        "player",
        "https://labs.phaser.io/assets/sprites/dude.png",
        {
            frameWidth: 32,
            frameHeight: 48
        }
    );
}

function create() {

    this.add.image(480, 270, "sky");

    this.physics.world.setBounds(0, 0, 3000, 540);

    this.cameras.main.setBounds(0, 0, 3000, 540);

    platforms = this.physics.add.staticGroup();

    for (let i = 0; i < 12; i++) {

        platforms.create(i * 256, 520, "ground")
            .refreshBody();

    }

    platforms.create(400, 420, "ground");
    platforms.create(700, 330, "ground");
    platforms.create(1100, 260, "ground");
    platforms.create(1500, 380, "ground");
    platforms.create(1900, 280, "ground");
    platforms.create(2300, 360, "ground");

    player = this.physics.add.sprite(100, 400, "player");

    player.setBounce(0.1);
    player.setCollideWorldBounds(true);

    this.physics.add.collider(player, platforms);

    this.cameras.main.startFollow(player);

    this.cameras.main.setLerp(0.1, 0.1);

    this.anims.create({
        key: "left",
        frames: this.anims.generateFrameNumbers(
            "player",
            { start: 0, end: 3 }
        ),
        frameRate: 10,
        repeat: -1
    });

    this.anims.create({
        key: "turn",
        frames: [{ key: "player", frame: 4 }],
        frameRate: 20
    });

    this.anims.create({
        key: "right",
        frames: this.anims.generateFrameNumbers(
            "player",
            { start: 5, end: 8 }
        ),
        frameRate: 10,
        repeat: -1
    });

    cursors = this.input.keyboard.createCursorKeys();

    scoreText = this.add.text(
        20,
        20,
        "Coins: 0",
        {
            fontSize: "28px",
            color: "#ffffff"
        }
    );

    scoreText.setScrollFactor(0);

    // Continue in Part 2..
    // ----- Coins -----
    coins = this.physics.add.group({
        key: "coin",
        repeat: 14,
        setXY: { x: 120, y: 0, stepX: 180 }
    });

    coins.children.iterate(function (coin) {
        coin.setBounceY(Phaser.Math.FloatBetween(0.2, 0.5));
    });

    this.physics.add.collider(coins, platforms);

    this.physics.add.overlap(
        player,
        coins,
        collectCoin,
        null,
        this
    );

    // ----- Enemy -----
    enemy = this.physics.add.sprite(1300, 420, "enemy");

    enemy.setBounce(1);
    enemy.setCollideWorldBounds(true);
    enemy.setVelocityX(120);

    this.physics.add.collider(enemy, platforms);

    this.physics.add.overlap(
        player,
        enemy,
        hitEnemy,
        null,
        this
    );

    // ----- Finish Flag -----
    flag = this.physics.add.staticSprite(
        2800,
        430,
        "flag"
    );

    this.physics.add.overlap(
        player,
        flag,
        finishGame,
        null,
        this
    );

} // END create()



function update() {

    if (cursors.left.isDown) {

        player.setVelocityX(-220);
        player.anims.play("left", true);

    }
    else if (cursors.right.isDown) {

        player.setVelocityX(220);
        player.anims.play("right", true);

    }
    else {

        player.setVelocityX(0);
        player.anims.play("turn");

    }

    if (
        cursors.up.isDown &&
        player.body.touching.down
    ) {

        player.setVelocityY(-520);

    }

}



// =============================

function collectCoin(player, coin) {

    coin.disableBody(true, true);

    score++;

    scoreText.setText(
        "Coins: " + score
    );

}



// =============================

function hitEnemy(player, enemy) {

    player.setTint(0xff0000);

    player.setVelocity(-250, -250);

    setTimeout(function () {

        player.clearTint();

    }, 300);

}



// =============================

function finishGame() {

    alert(
        "🎉 Congratulations!\nYou completed the level!"
    );

    location.reload();

}
