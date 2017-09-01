mainApp.controller('Game2Controller', function ($scope, TherapeuticalSoundService) {
    /**
     * Created by Think on 2017/7/31.
     */
// Create our 'main' state that will contain the game
    var game;
    var audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    var source;

    function getData(filename) {
        source = audioCtx.createBufferSource();
        source.loop = true; //lire le fichier chargé en boucle
        var request = new XMLHttpRequest();
        request.open('GET', '/static/audio/' + filename, true);
        request.responseType = 'arraybuffer';
        request.onload = function () {
            var audioData = request.response;
            audioCtx.decodeAudioData(audioData, function (buffer) {
                    source.buffer = buffer;
                },
                function (e) {
                    return "Error with decoding audio data" + e.err;
                });

        };
        request.send();
    }

    $scope.$on('$viewContentLoaded', function () {
        TherapeuticalSoundService.getSoundLocation().then(function(response) {
            getData(response);
        });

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
        var gainNode;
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
                gainNode = audioCtx.createGain();
                gainNode.gain.value = 0;

                source.connect(gainNode);
                gainNode.connect(audioCtx.destination);

                source.start();
            },

            update: function () {
                //DEBUG
                if (cursors.left.isDown) {
                    game.destroy();
                    source.stop();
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
                    console.log(gainNode.gain.value)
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
                        source.stop();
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

        /**
         * Created by Think on 2017/7/31.
         */
// Create our 'main' state that will contain the game
        var overState = {
            init: function () {
                this.scale.scaleMode = Phaser.ScaleManager.SHOW_ALL;
                this.scale.pageAlignHorizontally = true;
                this.scale.pageAlignVertically = true;

            },

            preload: function () {
                // This function will be executed at the beginning
                // That's where we load the images and sounds
                game.load.image('cong', 'static/js/games/connectionrewrite/images/congratulations.png');
            },

            create: function () {
                this.stage.backgroundColor = "#ffffff";
                var congsprite = game.add.sprite(game.world.centerX, game.world.centerY, 'cong');
                congsprite.anchor.setTo(0.5, 0.5);

            }

        };
// Initialize Phaser
        game = new Phaser.Game(800, 600, Phaser.AUTO, 'game-view', null);
        //    var graphics = game.add.graphics(0, 0);
        var imagearray = [];
        imagearray[0] = [[52, 290], [206, 223], [345, 189], [469, 188], [530, 268],
            [620, 186], [662, 191], [699, 256], [712, 325], [686, 378], [631, 407],
            [587, 398], [525, 335], [482, 403], [321, 397], [176, 361], [52, 290]];
        imagearray[1] = [[201, 333], [167, 281], [205, 275], [250, 206], [289, 184], [339, 31], [351, 66],
            [420, 87], [395, 135], [462, 164], [447, 220], [474, 304], [618, 142], [578, 232], [610, 291],
            [557, 360], [558, 551], [497, 342], [436, 387], [407, 407], [429, 443], [377, 495], [364, 423],
            [320, 430], [229, 384], [188, 382], [201, 333]];
        imagearray[2] = [[311, 482], [263, 425], [202, 356], [304, 175], [308, 108], [376, 115],
            [442, 97], [454, 52], [470, 97], [530, 120], [596, 104], [597, 178], [701, 360], [634, 430], [599, 481]
            , [585, 536], [488, 540], [483, 510], [415, 509], [418, 537], [312, 539], [311, 482],
            [542, 260], [573, 315], [456, 390], [330, 314], [361, 258], [414, 132], [451, 142], [492, 132], [542, 260],
            [226, 382], [161, 394], [129, 343], [174, 260], [102, 362], [157, 428], [263, 425]];
        var arrayindex = 0;
        // Add the 'mainState' and call it 'main'
        game.state.add('main', mainState);
        game.state.add('menu', menuState);
        game.state.add('over', overState);
        //   var BackLayer = game.add.group();
        // Start the state to actually start the game
        game.state.start('menu');
    });

    $scope.$on('$destroy', function () {
        game.destroy();
        audioCtx.close();
        console.log("destroy stuff was ok");
    });

});