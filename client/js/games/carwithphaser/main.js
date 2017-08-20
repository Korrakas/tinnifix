/**
 * Created by Think on 2017/8/4.
 */
var mainState = {

    create: function () {
        //background
        this.backfield = this.add.tileSprite(0, 0, this.world.width, this.world.height, 'bgdark');//background
        this.backfield.alpha = 0.8;
        //dirs and coins
        this.dirt = this.add.sprite(120, 0, 'dirt');
        this.dirt.scale.setTo(0.2);
        this.dirt.anchor.setTo(0.5);
        this.physics.arcade.enable(this.dirt);
        this.dirt.checkWorldBounds = true;
        this.dirt.outOfBoundsKill = true;
        this.dirt.kill();

        this.coins = this.add.group();
        this.createcoin(120);
        this.createcoin(600);

        this.car = this.add.sprite(this.world.centerX, this.world.centerY + 235, 'car1');
        this.car.anchor.setTo(0.5, 0.5);
        this.tunnel = false;
        this.carspeed = 200;//define a variable called carspeed
        //create sound
        this.tin = 12000 / 1000;
        this.indexarr = 0;
        this.crsoundarr(this.tin);//array for sound
        this.crsource();//oscillator source for sound

        //loop for adding coins/dirts
        this.timerexa = this.time.events.loop(3000, this.addPreGroups, this);

        //physics
        this.physics.enable(this.car, Phaser.Physics.ARCADE);
        this.activemouse = true;
        this.car.body.collideWorldBounds = true;
        //save the last input.x
        this.conservex = this.input.x;
        //keyboard
        this.keyb = this.input.keyboard.createCursorKeys();

        //score
        this.score = 0;
        this.labelScore = game.add.text(20, 20, "0", {font: "30px Arial", fill: "#ffffff"});


    },
    update: function () {
        //move the backgroud
        this.backfield.autoScroll(0, this.carspeed);
        //keyboard control
        this.car.body.velocity.x = 0;
        if (this.keyb.left.isDown) {
            this.activemouse = false;
            this.car.body.velocity.x = -350 * this.carspeed / 200;
        }
        if (this.keyb.right.isDown) {
            this.activemouse = false;
            this.car.body.velocity.x = 350 * this.carspeed / 200;
        }
        //mouse control
        if (Math.abs(this.input.x - this.conservex) > 0.2) {
            this.activemouse = true;
        }
        if (this.activemouse) {
            this.physics.arcade.moveToXY(this.car, this.input.x, this.world.height, 400 * this.carspeed / 200);
        }
        this.conservex = this.input.x;
        //detect hitcoin
        this.physics.arcade.overlap(this.coins, this.car, this.hitCoin, null, this);
    },

    createcoin: function (x) {
        var coin = this.add.sprite(x, 0, 'coin');
        coin.scale.setTo(0.5);
        coin.scale.setTo(0.5);
        coin.anchor.setTo(0.5);
        coin.anchor.setTo(0.5);
        this.physics.arcade.enable(coin);
        coin.checkWorldBounds = true;
        coin.outOfBoundsKill = true;
        coin.kill();
        this.coins.add(coin);
    },

    addcoin: function (index) {
        this.coins.getChildAt(index).reset(index * 480 + 120, 0);
        this.coins.getChildAt(index).alive = true;
        this.coins.getChildAt(index).body.velocity.y = this.carspeed;
    },


    adddirt: function (x) {
        this.dirt.reset(x, 0);
        this.dirt.alive = true;
        this.dirt.body.velocity.y = this.carspeed;

    },
//add the coins and dirts for practice, after practice, we call addGroups()
    addPreGroups: function () {
        //console.log("addPreGroups");
        if (this.indexarr < this.arrexample.length) {
            var side = this.arrexample[this.indexarr][1];
            if (side === 0) {
                this.adddirt(600);
            }
            else {
                this.adddirt(120);
            }
            this.addcoin(0);
            this.addcoin(1);
            this.crsound(this.indexarr, this.arrexample);
            this.indexarr += 1;
            //console.log(this.indexarr);
        } else {
            this.time.events.remove(this.timerexa);
            this.tunnelsprite = this.add.sprite(this.world.centerX, this.world.centerY, 'tunnel');
            this.tunnelsprite.anchor.setTo(0.5);
            this.time.events.add(3000, this.tunnelsprite.destroy, this.tunnelsprite);
            this.add.tween(this.backfield).to({alpha: 1}, 2000, Phaser.Easing.Linear.None, true);
            this.tunnel = true;
            this.indexarr = 0;
            this.timer = this.time.events.loop(3000, this.addGroups, this);
        }
        //console.log("this.coins");
        //console.log(this.coins);
    },
// add the coins and dirts automatically
    addGroups: function () {
        if (this.indexarr < this.arr.length) {
            this.addcoin(0);
            this.addcoin(1);
            this.crsound(this.indexarr, this.arr);
            this.indexarr += 1;
            //console.log("this.coins");
            //console.log(this.coins);
        } else {
            this.shutdown();
        }
    },

// we the car hits the coin
    hitCoin: function (car, coin) {
        var hitside;
        if (this.tunnel) {
            hitside = (this.arr[this.indexarr - 1][1]) * 480 + 120;
        } else {
            hitside = (this.arrexample[this.indexarr - 1][1]) * 480 + 120;
        }

        if (hitside === coin.x) {
            this.score += 10;
            this.labelScore.text = this.score;
            if (this.score === 150) {
                this.carspeed += 100;
                this.timer.delay = 200 * 3000 / this.carspeed;
            }
            if (this.score === 250) {
                this.carspeed += 100;
                this.timer.delay = 200 * 3000 / this.carspeed;
            }
            if (this.tunnel) {
                this.indexsave.push(this.indexarr - 1);
            }
        }
        coin.kill();
    },
// create an array for playing sound according to the frequency of tinnitus
    crsoundarr: function (tin) {
        this.arr = [];
        this.arrsave = this.arr;
        this.indexsave = [];
        var i = 0, n = 2, N = 14 - 10 + 1;//n:choix du volume, N: choix de la frequence
        //create an original array
        for (; i < N; i++) {
            this.arr.push([i + 10, 0, 0.01, false]);
            this.arr.push([i + 10, 0, 0.1, false]);
            //   arr.push([i + 10, 0, 1, false]);
            this.arr.push([i + 10, 1, 0.01, false]);
            this.arr.push([i + 10, 1, 0.1, false]);
            //   arr.push([i + 10, 1, 1, false]);
        }
        //make the array more intelligent
        for (i = 1; i < 3; i++) {
            this.arr.push([tin - i * 0.33, 0, 0.01, false]);
            this.arr.unshift([tin - i * 0.33, 0, 0.1, false]);
            this.arr.unshift([tin - i * 0.33, 1, 0.01, false]);
            this.arr.push([tin - i * 0.33, 1, 0.1, false]);
        }
        //console.log(this.arr);
        var temp;
        var t;
        for (i = 2 * n * (N + 2) - 1; i > 0; i--) {
            temp = Math.round((Math.random() * (N + 2) * 2 * n) % i);
            t = this.arr[temp];
            this.arr[temp] = this.arr[i];
            this.arr[i] = t;
        }
        //console.log("arr ");
        //console.log(this.arr);

        this.arrexample = [];
        var divi = 6;
        var num = Math.floor(this.arr.length / divi);
        var indexexa;
        for (i = 0; i < divi; i++) {
            indexexa = Math.floor(Math.random() * num) + i * num;
            console.log(indexexa);
            this.arrexample[i] = this.arr[indexexa];
        }
        //console.log("arrexample ");
        //console.log(this.arrexample);
    },
//the basic variables which should be created in create()
    crsource: function () {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        this.merger = this.audioCtx.createChannelMerger(2);
        this.merger.connect(this.audioCtx.destination);
        //sound
        this.gainNode = this.audioCtx.createGain();

        //silence
        this.silence = this.audioCtx.createBufferSource();

        this.oscillator = this.audioCtx.createOscillator();
        this.oscillator.connect(this.gainNode);
        this.oscillator.start();
    },
//create a sound according to the index of an array
    crsound: function (arrindex, arr) {
        this.gainNode.disconnect();
        var volume = 10 ^ (arr[arrindex][2] * 1 / 20);
        var freq = arr[arrindex][0] * 1000;
        var side = arr[arrindex][1];
        this.oscillator.frequency.value = freq;
        this.gainNode.gain.value = volume;
        this.silence.connect(this.merger, 0, 1 - side);
        this.oscillator.frequency.value = freq;
        this.gainNode.connect(this.merger, 0, side);
    },
//when the game is over
    shutdown: function () {
        this.time.events.remove(this.timer);
        this.oscillator.stop();
        var i = 0;
        //console.log("indexsave ");
        //console.log(this.indexsave);
        for (; i < this.indexsave.length; i++) {
            this.arrsave[this.indexsave[i]][3] = true;
        }
        this.coins.destroy();
        this.dirt.destroy();
        //console.log(this.dirt);
        var gjbsprite = this.add.sprite(this.world.centerX, this.world.centerY - 20, 'goodjob');
        gjbsprite.scale.setTo(0.9);
        gjbsprite.anchor.setTo(0.5);
        //console.log("arrsave ");
        //console.log(this.arrsave);
    }

};
