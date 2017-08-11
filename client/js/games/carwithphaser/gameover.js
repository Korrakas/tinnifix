/**
 * Created by Think on 2017/8/4.
 */
var overState = {
    init: function(){
        this.scale.scaleMode = Phaser.ScaleManager.SHOW_ALL;
        this.scale.pageAlignHorizontally = true;
        this.scale.pageAlignVertically = true;

    },

    preload: function () {
        // This function will be executed at the beginning
        // That's where we load the images and sounds
        game.load.image('cong', 'images/congratulations.png');
    },

    create: function () {
        this.stage.backgroundColor="#ffffff";
        var congsprite=game.add.sprite(game.world.centerX, game.world.centerY, 'cong');
        congsprite.anchor.setTo(0.5,0.5);

    }

};