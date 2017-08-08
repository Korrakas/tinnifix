// Create our 'main' state that will contain the game

var text;
var dist;
var poly;
var firstpolys;
var pointindex = 1;
var levelobj = [];
var BackLayer;
var mainState;
var freq = 6000;
var audioCtx;
var gainNode;
var oscillator;
var manim;

var cursors;

mainState = {

    init: function () {
        this.scale.scaleMode = Phaser.ScaleManager.SHOW_ALL;
        this.scale.pageAlignHorizontally = true;
        this.scale.pageAlignVertically = true;
    },

    preload: function () {
        game.load.image('carrot', "static/js/games/connectionrewrite/images/carrot1.jpg");
        game.load.image('start', "static/js/games/connectionrewrite/images/start.png");
        game.load.image('fish', "static/js/games/connectionrewrite/images/fish.jpg");
        game.load.image('monkey', "static/js/games/connectionrewrite/images/monkey.png");
        game.load.image('level1', "static/js/games/connectionrewrite/images/level1.png");
        game.load.image('level2', "static/js/games/connectionrewrite/images/level2.png");
        game.load.image('level3', "static/js/games/connectionrewrite/images/level3.png");
        game.load.image('nextlevel', "static/js/games/connectionrewrite/images/next.png");
        game.load.image('goodjob', "static/js/games/connectionrewrite/images/goodjob.png");
        game.load.audio('right', 'static/js/games/connectionrewrite/audio/right.wav');
        game.load.audio('win', 'static/js/games/connectionrewrite/audio/win.mp3');

        levelobj = [['level1', 'carrot', 0.8, 3 / 2, 8], ['level2', 'fish', 0.45, 13 / 8, 4], ['level3', 'monkey', 1, 7 / 4, 2]];
        //sound
    },

    create: function () {
        //DEBUG
        cursors = game.input.keyboard.createCursorKeys();

        //DEBUG
        dist = 1000;
        //Layers
        this.stage.backgroundColor = "#ffffff";
        BackLayer = game.add.group();
        firstpolys = game.add.group();
        //this.add.button(550, 500, 'nextlevel', this.gtnext, this);
        //show the level
        var lsprite = game.add.sprite(game.world.centerX, game.world.centerY, levelobj[arrayindex][0]);
        lsprite.anchor.setTo(0.5, 0.5);
        lsprite.alpha = 1;
        game.add.tween(lsprite).to({alpha: 0}, 3000, Phaser.Easing.Linear.None, true);
        //show the points left
        text = game.add.text(0, 0, imagearray[arrayindex].length - pointindex + " points left", {
            font: "30px Arial",
            fill: "#b81ba6",
            align: "center"
        });

        //initial points...
        if (arrayindex == 0) {
            //polygon area
            this.fdrawpoly();
            this.fdrawnopoly();
            pointindex = 2;
        }
        else {
            var graphics = game.add.graphics(0, 0);
            graphics.beginFill(0x8e3c8a, 1);
            graphics.drawCircle(imagearray[arrayindex][0][0], imagearray[arrayindex][0][1], 10);
            this.updatepoly(imagearray[arrayindex], pointindex - 1);
        }
        //sound
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        gainNode = audioCtx.createGain();
        gainNode.gain.value = 0;
        oscillator = audioCtx.createOscillator();
        oscillator.frequency.value = freq; // value in hertz
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.start();
    },

    update: function () {
        //DEBUG
        if (cursors.left.isDown) {
            game.destroy();
            oscillator.stop();
        }
        //DEBUG
        text.setText(imagearray[arrayindex].length - pointindex + " points left");
        //text.setText(" mouseposition " + game.input.x+" "+game.input.y);
        var curarr = imagearray[arrayindex];
        //text.setText(curarr.length-pointindex+" points left");
        if (pointindex < curarr.length) {
            //dist
            dist = Math.abs(game.input.x - curarr[pointindex][0])
                + Math.abs(game.input.y - curarr[pointindex][1]);
            //mouse animation
            this.mouseanimation(curarr, pointindex);

        } else {
            dist = 1000;
        }
        //detect area for the next point
        if (poly.contains(game.input.x, game.input.y)) {
            gainNode.gain.value = (dist > 1) ? (8.0 / dist) * (8.0 / dist) : 64;
            //gainNode.gain.value=2*Math.exp(10-dist);
        } else {
            gainNode.gain.value = 0;
        }
        //get close enough to the point
        if (dist < 10) {
            //
            if (arrayindex == 0 && pointindex == 2) {
                game.add.tween(firstpolys).to({alpha: 0}, 2000, Phaser.Easing.Linear.None, true);
            }
            //draw lines & circles
            if (arrayindex == 2 && (pointindex == 22 || pointindex == 31)) {
                var graphics = game.add.graphics(0, 0);
                graphics.beginFill(0x8e3c8a, 1);
                graphics.drawCircle(curarr[pointindex][0], curarr[pointindex][1], 10);
            } else {
                this.drawfind(curarr, pointindex);
                console.log("pointindex: draw)" + pointindex);
            }

            if (pointindex < curarr.length - 1) {
                this.updatepoly(curarr, pointindex);
                //console.log("pointindex: before++ )"+pointindex);
                // go to the next one
                pointindex++;
                //sound effect
                var rightmusic = game.add.audio('right');
                rightmusic.volume = 0.05;
                rightmusic.play();
                console.log("pointindex: after++ )" + pointindex);
            } else {
                console.log("pointindex==length-1");
                this.drawfind(curarr, pointindex - 1);
                //stop oscilaator
                oscillator.stop();
                //show the real image
                var backimage = BackLayer.create(game.world.centerX, game.world.centerY, levelobj[arrayindex][1]);
                backimage.anchor.setTo(0.5, 0.5);
                backimage.alpha = 0.3;
                backimage.scale.set(levelobj[arrayindex][2]);
                var goodsprite = game.add.sprite(game.world.centerX, game.world.centerY, 'goodjob');
                goodsprite.alpha = 0;
                goodsprite.scale.setTo(0.8);
                goodsprite.anchor.setTo(0.5, 0.5);
                game.add.tween(goodsprite).to({alpha: 1}, 3000, Phaser.Easing.Linear.None, true);
                this.add.button(550, 550, 'nextlevel', this.gtnext, this);
                //sound effect
                var winmusic = game.add.audio('win');
                winmusic.volume = 0.3;
                winmusic.play();
                pointindex++;
            }

        }
    },

    render: function () {
        game.debug.geom(manim, "#cb1cb9");
    },

    drawfind: function (cur, index) {
        var graphics = game.add.graphics(0, 0);
        graphics.beginFill(0x8e3c8a, 1);
        graphics.drawCircle(cur[index][0], cur[index][1], 10);
        graphics.lineStyle(3, 0xcb1cb9, 1);
        graphics.moveTo(cur[index - 1][0], cur[index - 1][1]);
        graphics.lineTo(cur[index][0], cur[index][1]);
        graphics.endFill();
    },
    gtnext: function () {
        if (arrayindex < 2) {
            arrayindex++;
            pointindex = 1;
            this.game.state.start('main');
        } else {
            game.state.start('over');
        }

    },
    updatepoly: function (curarr, pointindex) {
        console.log("pointindex in updatepoly" + pointindex);
        var promid = levelobj[arrayindex][3];
        var prodist = levelobj[arrayindex][4];
        var curdist = Math.sqrt(Math.pow(curarr[pointindex][0] - curarr[pointindex + 1][0], 2)
            + Math.pow(curarr[pointindex][1] - curarr[pointindex + 1][1], 2));
        var curmidx = (1 - promid) * curarr[pointindex][0] + promid * curarr[pointindex + 1][0];
        var curmidy = (1 - promid) * curarr[pointindex][1] + promid * curarr[pointindex + 1][1];
        var slope = (curarr[pointindex][0] - curarr[pointindex + 1][0]) / (curarr[pointindex + 1][1] - curarr[pointindex][1]);
        var para = Math.sqrt(curdist * curdist / (prodist * (1 + slope * slope)));
        var cross1x = para + curmidx;
        var cross1y = slope * (cross1x - curmidx) + curmidy;
        var cross2x = curmidx - para;
        var cross2y = slope * (cross2x - curmidx) + curmidy;

        poly = new Phaser.Polygon([new Phaser.Point(curarr[pointindex][0], curarr[pointindex][1]),
            new Phaser.Point(cross1x, cross1y), new Phaser.Point(cross2x, cross2y)]);
        //test, show the poly area
        // var graphics = game.add.graphics(0, 0);
        // graphics.beginFill(0x4BCB55);
        // graphics.drawPolygon(poly.points);
        // graphics.alpha=0.2;
        // graphics.endFill();
    },
    fdrawpoly: function () {
        var graphics = game.add.graphics(0, 0);
        graphics.beginFill(0xFF33ff);
        //first poly
        this.updatepoly(imagearray[arrayindex], 0);
        var poly1 = graphics.drawPolygon(poly.points);
        poly1.alpha = 0.3;
        firstpolys.add(poly1);
        //graphics.endFill();
        //second poly
        this.updatepoly(imagearray[arrayindex], 1);
        var poly2 = graphics.drawPolygon(poly.points);
        poly2.alpha = 0.3;
        firstpolys.add(poly2);
        graphics.endFill();


    },
    fdrawnopoly: function () {
        var graphics = game.add.graphics(0, 0);
        //firdt two points
        graphics.beginFill(0x8e3c8a, 1);
        graphics.drawCircle(imagearray[arrayindex][0][0], imagearray[arrayindex][0][1], 10);
        graphics.drawCircle(imagearray[arrayindex][1][0], imagearray[arrayindex][1][1], 10);
        //first lineimagearray[arrayindex]
        graphics.lineStyle(3, 0xcb1cb9, 1);
        graphics.moveTo(imagearray[arrayindex][0][0], imagearray[arrayindex][0][1]);
        graphics.lineTo(imagearray[arrayindex][1][0], imagearray[arrayindex][1][1]);
        graphics.endFill();

    },

    mouseanimation: function (cur, index) {
        manim = new Phaser.Line(cur[index - 1][0], cur[index - 1][1], game.input.x, game.input.y);
    }


};

