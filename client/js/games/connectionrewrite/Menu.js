/**
 * Created by Think on 2017/7/31.
 */
// Create our 'main' state that will contain the game
var menuState = {
    init: function () {
        this.scale.scaleMode = Phaser.ScaleManager.SHOW_ALL;
        this.scale.pageAlignHorizontally = true;
        this.scale.pageAlignVertically = true;

    },

    preload: function () {
        // This function will be executed at the beginning
        // That's where we load the images and sounds
        game.load.image('start', 'static/js/games/connectionrewrite/images/start.png');
        game.load.image('logo', 'static/js/games/connectionrewrite/images/Connecting1.png');
    },

    create: function () {
        this.stage.backgroundColor = "#ffffff";
        var logosprite = game.add.sprite(game.world.centerX, game.world.centerY - 100, 'logo');
        logosprite.anchor.setTo(0.5, 0.5);

        this.add.button(game.world.centerX - 140, game.world.centerY + 70, 'start', this.startGame, this)
    },

    startGame: function () {
        this.state.start('main');
    }

};

