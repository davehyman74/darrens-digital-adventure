const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  backgroundColor: '#1d1d1d',
  physics: {
    default: 'arcade',
    arcade: { gravity: { y: 0 }, debug: false }
  },
  scene: {
    preload: preload,
    create: create,
    update: update
  }
};

let player;
let cursors;
let badgeText;
let badges = [];

const game = new Phaser.Game(config);

function preload() {
  this.load.image('tiles', 'https://labs.phaser.io/assets/tilemaps/tiles/dungeon.png');
  this.load.tilemapTiledJSON('map', 'https://labs.phaser.io/assets/tilemaps/maps/dungeon-01.json');
  this.load.spritesheet('darren', 'https://labs.phaser.io/assets/sprites/dude.png', { frameWidth: 32, frameHeight: 48 });
}

function create() {
  const map = this.make.tilemap({ key: 'map' });
  const tileset = map.addTilesetImage('dungeon', 'tiles');
  const layer = map.createLayer(0, tileset, 0, 0);

  player = this.physics.add.sprite(100, 100, 'darren');
  player.setCollideWorldBounds(true);

  this.anims.create({
    key: 'walk',
    frames: this.anims.generateFrameNumbers('darren', { start: 0, end: 3 }),
    frameRate: 10,
    repeat: -1
  });

  cursors = this.input.keyboard.createCursorKeys();

  badgeText = this.add.text(16, 16, 'Badges: None', {
    fontSize: '16px',
    fill: '#ffffff'
  }).setScrollFactor(0);
}

function update() {
  player.setVelocity(0);

  if (cursors.left.isDown) {
    player.setVelocityX(-160);
    player.anims.play('walk', true);
  } else if (cursors.right.isDown) {
    player.setVelocityX(160);
    player.anims.play('walk', true);
  } else if (cursors.up.isDown) {
    player.setVelocityY(-160);
    player.anims.play('walk', true);
  } else if (cursors.down.isDown) {
    player.setVelocityY(160);
    player.anims.play('walk', true);
  } else {
    player.anims.stop();
  }
}
