
var menuState = {
    init: function () {
        //loading screen will have a white background
        this.stage.backgroundColor = '#fff';
        //scaling options
        this.scale.scaleMode = Phaser.ScaleManager.SHOW_ALL;
        //have the game centered horizontally
        this.scale.pageAlignHorizontally = true;
        this.scale.pageAlignVertically = true;
    },
    preload: function () {
        //load game assets

        this.load.image('backg','images/bg2.jpg');
        this.load.image('bgdark','images/bgdark.jpg');
        this.load.image('start', 'images/start.png');
        this.load.image('dirt','images/dirt.png');
        this.load.image('car1','images/car1.png');
        this.load.image('coin','images/coin.png');
        this.load.image('tunnel','images/tunnel.png');
        this.load.image('goodjob','images/goodjob.png');


    },

    create: function () {
        this.backfield=this.add.tileSprite(0,0,this.world.width,this.world.height,'bgdark');
        this.backfield.alpha=0.8;
        this.carspeed=200;
        this.car=this.add.sprite(this.world.centerX,this.world.centerY+235,'car1');
        this.car.anchor.setTo(0.5,0.5);
        this.add.button(this.world.centerX-230, this.world.centerY-100, 'start', this.startGame, this);



    },
    update: function(){
        this.backfield.autoScroll(0, this.carspeed);

    },

    startGame: function () {
        this.state.start('main');
    }
};
