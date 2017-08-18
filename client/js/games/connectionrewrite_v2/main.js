
var text;//text for showing the number of points left
var dist;//the distance between the mouse and the next point to find
var poly;//the polygon area for detecting the next point
var firstpolys;//a group for making sure that the polygon is in the upper layer
var pointindex=1;//index for accessing the point in the imagearray[arrayindex]
var levelobj=[];//for initial settings for different levels
var BackLayer;//bottom layer for showing the backimage at the end
var mainState;// game state contains the main part of the game
var freq=6000;// the frequency of the oscillator
var audioCtx;//audio context----"WEB AUDIO API"
var gainNode;//audio node for changing volume
var oscillator;//oscillator for creating sound with specific frequency
var manim;//the line obj starts at the point last drawn , ends at the mouse's position

var imagearray=[];//array that contains the points of different pictures
//the first picture--"carrot" ,level 1
imagearray[0]=[[52,290],[206,223],[345,189],[469,188], [530,268],
    [620,186],[662,191],[699,256],[712,325],[686,378], [631,407],
    [587,398],[525,335],[482,403],[321,397],[176,361],[52,290]];
//the second picture--"fish", level 2
imagearray[1]=[[201,333],[167,281],[205,275],[250,206],[289,184],[339,31],[351,66],
    [420,87],[395,135],[462,164],[447,220],[474,304],[618,142],[578,232],[610,291],
    [557,360],[558,551],[497,342],[436,387],[407,407],[429,443],[377,495],[364,423],
    [320,430],[229,384],[188,382],[201,333]];
//the third picture--"monkey", level 3
imagearray[2]=[[311,482],[263,425],[202,356],[304,175],[308,108],[376,115],
    [442,97],[454,52],[470,97],[530,120],[596,104],[597,178],[701,360],[634,430],[599,481]
    ,[585,536],[488,540],[483,510],[415,509],[418,537],[312,539],[311,482],
    [542,260],[573,315],[456,390],[330,314],[361,258],[414,132],[451,142],[492,132],[542,260],
    [226,382],[161,394],[129,343],[174,260],[102,362],[157,428],[263,425]];
var arrayindex=0;//access the picture by imagearray[arrayindex]

mainState = {

    init: function(){
        //scaling options
        this.scale.scaleMode = Phaser.ScaleManager.SHOW_ALL;
        //have the game centered horizontally
        this.scale.pageAlignHorizontally = true;
        this.scale.pageAlignVertically = true;
    },

    preload: function() {
        //load assets
        game.load.image('carrot', "images/carrot1.jpg");
        game.load.image('start', "images/start.png");
        game.load.image('fish', "images/fish.jpg");
        game.load.image('monkey', "images/monkey.png");
        game.load.image('level1', "images/level1.png");
        game.load.image('level2', "images/level2.png");
        game.load.image('level3', "images/level3.png");
        game.load.image('nextlevel', "images/next.png");
        game.load.image('goodjob', "images/goodjob.png");
        game.load.audio('right','audio/right.wav');
        game.load.audio('win','audio/win.mp3');
    //initial setings for different levels:
    //[levelsprite, backimage, backimage's scale,the parameter for setting the polygon area,the parameter for setting the polygon area]
        levelobj=[['level1','carrot',0.8,3/2,8],['level2','fish',0.45,13/8,4],['level3','monkey',1,7/4,2]];
        //sound
    },

    create: function() {
        //the default value of the distance
        dist=1000;
        //Layers
        this.stage.backgroundColor="#ffffff";
        BackLayer = game.add.group();//BackLayer:global variable
        firstpolys=game.add.group();//firstpolys:global variable
        //show the levelsprite
        var lsprite = game.add.sprite(game.world.centerX, game.world.centerY, levelobj[arrayindex][0]);
        lsprite.anchor.setTo(0.5);
        lsprite.alpha = 1;
        game.add.tween(lsprite).to( { alpha: 0 }, 3000, Phaser.Easing.Linear.None, true);//fade out
        //show the number of the points left
        text = game.add.text(0, 0, imagearray[arrayindex].length-pointindex+" points left", {
            font: "30px Arial",
            fill: "#b81ba6",
            align: "center"
        });

        //initial points...
        if(arrayindex===0) {
            //polygon area
            this.fdrawpoly();
            this.fdrawnopoly();
            pointindex=2;
        }
        else{//update the triangle area normally
            var graphics = game.add.graphics(0, 0);
            graphics.beginFill(0x8e3c8a, 1);
            graphics.drawCircle(imagearray[arrayindex][0][0], imagearray[arrayindex][0][1], 10);
            this.updatepoly(imagearray[arrayindex], pointindex-1);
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

    update: function() {
        //set the text according to the number of points left
        text.setText(imagearray[arrayindex].length-pointindex+" points left");
        //text.setText(" mouseposition " + game.input.x+" "+game.input.y);
        var curarr= imagearray[arrayindex];
        //text.setText(curarr.length-pointindex+" points left");
        if(pointindex<curarr.length)
        {
            //dist(not "real" distance, but a simple substitute)
                dist = Math.abs(game.input.x - curarr[pointindex][0])
                    + Math.abs(game.input.y - curarr[pointindex][1]);
                //mouse animation
        this.mouseanimation(curarr,pointindex);

        }else{
                dist=1000;//default value of distance
        }
        //detect area for the next point
        if(poly.contains(game.input.x, game.input.y)){
            gainNode.gain.value=(dist>1)?(8.0 / dist) * (8.0 / dist):64;
            //gainNode.gain.value=2*Math.exp(10-dist);
        }else{
            gainNode.gain.value=0;
        }
        //get close enough to the point
        if(dist<10)
        {
            //
            if(arrayindex===0 && pointindex===2){
                game.add.tween(firstpolys).to( { alpha: 0 }, 2000, Phaser.Easing.Linear.None, true);
            }
            //draw lines & circles
                if (arrayindex === 2 && (pointindex === 22 || pointindex===31)) {
                //some particular points that we don't draw lines but only circles
                    var graphics = game.add.graphics(0, 0);
                    graphics.beginFill(0x8e3c8a, 1);
                    graphics.drawCircle(curarr[pointindex][0], curarr[pointindex][1], 10);
                } else {//draw lines & circles normally
                    this.drawfind(curarr, pointindex);
                    console.log("pointindex: draw)"+pointindex);
                }

                if(pointindex<curarr.length-1) {
                    this.updatepoly(curarr, pointindex);
                    // go to the next one
                    pointindex++;
                    //sound effect
                    var rightmusic=game.add.audio('right');
                    rightmusic.volume=0.05;
                    rightmusic.play();
                    console.log("pointindex: after++ )" + pointindex);
                }else{
                //when the game ends
                            console.log("pointindex==length-1");
                            this.drawfind(curarr,pointindex-1);
                            //stop oscilaator
                           oscillator.stop();
                           //show the backimage(carrot/fish/monkey)
                            var backimage= BackLayer.create(game.world.centerX , game.world.centerY , levelobj[arrayindex][1]);
                             backimage.anchor.setTo(0.5, 0.5);
                             backimage.alpha=0.3;
                             backimage.scale.set(levelobj[arrayindex][2]);
                            var goodsprite=game.add.sprite(game.world.centerX, game.world.centerY, 'goodjob');
                            goodsprite.alpha=0;
                            goodsprite.scale.setTo(0.8);
                            goodsprite.anchor.setTo(0.5, 0.5);
                            game.add.tween(goodsprite).to( { alpha: 1 }, 3000, Phaser.Easing.Linear.None, true);
                            this.add.button(550, 550, 'nextlevel', this.gtnext, this);
                            //sound effect
                            var winmusic=game.add.audio('win');
                            winmusic.volume=0.3;
                            winmusic.play();
                            pointindex++;
                    }

        }
    },
//show the line object starts at the last point and ends at the mouse's position
    render: function(){
        game.debug.geom(manim,"#cb1cb9");
    },
//draw a line and a circle according to the position of the point that the patient finds
    drawfind: function(cur,index){
        var graphics = game.add.graphics(0, 0);
        graphics.beginFill(0x8e3c8a, 1);
        graphics.drawCircle(cur[index][0],cur[index][1],10);
        graphics.lineStyle(3, 0xcb1cb9, 1);
        graphics.moveTo(cur[index-1][0],cur[index-1][1]);
        graphics.lineTo(cur[index][0],cur[index][1]);
        graphics.endFill();
    },
    //go to the next level or end the game
    gtnext: function(){
        if(arrayindex<2){
            arrayindex++;
            pointindex=1;
            this.game.state.start('main');
        }else{
            game.state.start('over');
        }

    },
    //calculate the detection area for each point
    updatepoly: function (curarr,pointindex) {
        console.log("pointindex in updatepoly"+ pointindex);
        var promid=levelobj[arrayindex][3];
        var prodist=levelobj[arrayindex][4];
        var curdist=Math.sqrt(Math.pow(curarr[pointindex][0]-curarr[pointindex+1][0],2)
            +Math.pow(curarr[pointindex][1]-curarr[pointindex+1][1],2));
        var curmidx=(1-promid)*curarr[pointindex][0]+promid*curarr[pointindex+1][0];
        var curmidy=(1-promid)*curarr[pointindex][1]+promid*curarr[pointindex+1][1];
        var slope=(curarr[pointindex][0]-curarr[pointindex+1][0])/(curarr[pointindex+1][1]-curarr[pointindex][1]);
        var para=Math.sqrt(curdist*curdist/(prodist*(1+slope*slope)));
        var cross1x=para+curmidx;
        var cross1y=slope*(cross1x-curmidx)+curmidy;
        var cross2x=curmidx-para;
        var cross2y=slope*(cross2x-curmidx)+curmidy;

        poly = new Phaser.Polygon([ new Phaser.Point(curarr[pointindex][0], curarr[pointindex][1]),
            new Phaser.Point(cross1x,cross1y), new Phaser.Point(cross2x, cross2y)]);
        //test, show the triangle area，should not be shown in the game normally
        // var graphics = game.add.graphics(0, 0);
        // graphics.beginFill(0x4BCB55);
        // graphics.drawPolygon(poly.points);
        // graphics.alpha=0.2;
        // graphics.endFill();
},
    //draw triangle area at the beginning of level1 for tutorial
    fdrawpoly: function(){
        var graphics = game.add.graphics(0, 0);
        graphics.beginFill(0xFF33ff);
        //first poly
        this.updatepoly(imagearray[arrayindex],0);
        var poly1=graphics.drawPolygon(poly.points);
        poly1.alpha=0.3;
        firstpolys.add(poly1);
        //second poly
        this.updatepoly(imagearray[arrayindex],1);
        var poly2=graphics.drawPolygon(poly.points);
        poly2.alpha=0.3;
        firstpolys.add(poly2);
        graphics.endFill();


    },
    //draw circles and a line at the beginning of level1 for tutorial
    fdrawnopoly: function(){
        var graphics = game.add.graphics(0, 0);
        //firdt two points
        graphics.beginFill(0x8e3c8a, 1);
        graphics.drawCircle(imagearray[arrayindex][0][0], imagearray[arrayindex][0][1], 10);
        graphics.drawCircle(imagearray[arrayindex][1][0], imagearray[arrayindex][1][1], 10);
        //first lineimagearray[arrayindex]
        graphics.lineStyle(3, 0xcb1cb9, 1);
        graphics.moveTo(imagearray[arrayindex][0][0],imagearray[arrayindex][0][1]);
        graphics.lineTo(imagearray[arrayindex][1][0],imagearray[arrayindex][1][1]);
        graphics.endFill();

    },
    //create a line object starts at the point last drawn and the mouse’s position
    mouseanimation: function(cur,index){
        manim=new Phaser.Line(cur[index-1][0],cur[index-1][1], game.input.x,game.input.y);

    }


};

