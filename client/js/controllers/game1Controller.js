mainApp.controller('Game1Controller', function ($scope) {

    console.log($scope.$parent.test);

 //sound
    var tin=12000/1000;
    var arr=[],arrsave=arr,indexsave=[];
    var i=0,n=2,N=14-10+1;//n:choix du volume, N: choix de la frequence
    //create an original array
    for(;i<N;i++) {
        arr.push([i + 10, 0, 0.01, false]);
        arr.push([i + 10, 0, 0.1, false]);
        //   arr.push([i + 10, 0, 1, false]);
        arr.push([i + 10, 1, 0.01, false]);
        arr.push([i + 10, 1, 0.1, false]);
        //   arr.push([i + 10, 1, 1, false]);
    }
//make the array more intelligent
    for (i=1;i<3;i++){
        arr.push([tin-i*0.33,0,0.01,false]);
        arr.unshift([tin-i*0.33,0,0.1,false]);
//    arr.push([tin-i*0.33,0,1,false]);

        arr.unshift([tin-i*0.33,1,0.01,false]);
        arr.push([tin-i*0.33,1,0.1,false]);
        //   arr.unshift([tin-i*0.33,1,1,false]);
    }
    console.log(arr);
    for( i=2*n*(N+2)-1; i>0; i--) {
        var temp = Math.round((Math.random()*(N+2)*2*n)%i);
        var t = arr[temp];
        arr[temp] = arr[i];
        arr[i] = t;
    }
    //web audio api
    var audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    var merger = audioCtx.createChannelMerger(2);
    merger.connect(audioCtx.destination);
//sound
    var volume=0;
    var gainNode = audioCtx.createGain();
    gainNode.gain.value =volume;
//silence
    var freq=arr[0][0]*1000;
    var side=arr[0][1];
    var silence = audioCtx.createBufferSource();
    silence.connect(merger, 0, 1-side);

    var oscillator = audioCtx.createOscillator();
    oscillator.frequency.value = freq; // value in hertz
    oscillator.connect(gainNode);
    gainNode.connect(merger,0,side);


// Global
    var stage,score,scoreinfo, bg, bg2,car,starttag,goodjob,thisisnight;
//    var stageWidth = 800;
    var stageHeight = 500;
    var carSpeed = 1;
    var arrindex=0;
    var testindex=2;
    var backgrounddark = new Image();
    backgrounddark.src = 'static/images/bgdark.jpg';
// Car
    var centerX = 400;

// Coin
    var coinImage = new Image();
    var coins = new createjs.Container();
    var coinSlots = [385, 143, 623];

// Dirt
    var dirtImage = new Image();
    var dirts = new createjs.Container();
    var dirtSlots = [50, 535];

// Mouse
    var mousePosition;

    var night=false;
    var changebackgroung=false;

    $scope.main = function () {
        console.log("main , arrindex"+arrindex);
        stage = new createjs.Stage(document.getElementById('roady'));
        console.log(stage);
        loadAssets();//create the background, initiate the car, coins, dirts
        starttag.on("click", function() {
            console.log("click start");
            stage.removeChild(starttag);
            startGame();
        });
        createjs.Ticker.addEventListener('tick', update);
        createjs.Ticker.setFPS(300);
    };

    function loadAssets() {

        var backgroundImage = new Image();
        backgroundImage.src = 'static/images/bg.jpg';
        bg = new createjs.Bitmap(backgroundImage);
        bg2 = new createjs.Bitmap(backgroundImage);
        // Car
        var carImage = new Image();
        carImage.src = 'static/images/car.png';
        car = new createjs.Bitmap(carImage);
        // Coins
        coinImage.src = 'static/images/coin.png';
        // Dirt
        dirtImage.src = 'static/images/dirt.png';
        var startag = new Image();
        startag.src = 'static/images/start.png';
        starttag = new createjs.Bitmap(startag);
        initGameView();
    }

    function initGameView() {
        // Score Text
        score = new createjs.Text('0', 'bold 20px Courier New', '#FFFFFF');
        scoreinfo=new createjs.Text("Your Score: ", 'bold 20px Courier New', '#FFFFFF');
        scoreinfo.x=centerX-70;
        scoreinfo.y=12;

        score.x = centerX+100;
        score.y = 12;
        starttag.x= 100;
        starttag.y=100;
        // Second Background
        bg2.y = stageHeight*-1;
        // Car
        car.x = centerX - 30;
        car.y = 200;
        // Add gfx to stage
        stage.addChild(bg, bg2, score, dirts, coins, car,starttag,scoreinfo);
        // Init view
        stage.update();
    }

    function startGame() {//when the user click the screen
        arrindex=0;
        carSpeed = 2;
        createjs.Tween.get(car).to({ y: 400 }, 1000);
        //the car will be at the bottom (y:480)
        console.log("prepare to roadentityspawner");
        setTimeout(roadEntitySpawner, 100);
      //  roadEntitySpawner();
        // Mouse
        stage.on('stagemousemove', function (e) {
            mousePosition = e.stageX;
        });
    }

    function roadEntitySpawner() {
        //manage the process of creating the coins/dirts randomly
        console.log("roadEntitySpawner is running");
        var stepMillisLength = (stageHeight-100)/carSpeed*11;
        var coindirtran=Math.random() * stepMillisLength/10+stepMillisLength*0.9;
        if(night){
            stage.removeChild(thisisnight);

            nownight(coindirtran);
        }
        else{
            setTimeout(function () {
                console.log("testindex " + testindex);
                if (testindex === 2) {
                    oscillator.start();
                }
                addCoin(testindex);
                addDirt(side);
                testindex=testindex+2;
//            console.log("increase arrindex");
            }, coindirtran);
            if(testindex===10 ){
                var nightag = new Image();
                nightag.src = 'static/images/tunnel.png';
                thisisnight = new createjs.Bitmap(nightag);
                thisisnight.scale=0.8;
                thisisnight.x=110;
                thisisnight.y=110;
                console.log("add night word");
                stage.addChild(thisisnight);
            } else if(testindex>=12){
                night=true;
                changebackgroung=true;
            }
        }
        setTimeout(function () { roadEntitySpawner(); }, Math.random()*stepMillisLength/10+stepMillisLength*0.9);
    }

    function nownight(coindirtran){
        if (arrindex >= arr.length) {
            var goodtag = new Image();
            goodtag.src = 'static/images/goodjob.png';

            goodjob = new createjs.Bitmap(goodtag);
            goodjob.x= 100;
            goodjob.y=100;
            stage.addChild(goodjob);
            console.log(indexsave);
            for (var i = 0; i < indexsave.length; i++) {
                arrsave[indexsave[i]][3] = true;
            }
            setTimeout(oscillator.stop() ,1000);
            console.log(arrsave);
        } else {
            setTimeout(function () {
                //           console.log("arrindex " + arrindex);
                addCoin(arrindex);
                arrindex++;
//            console.log("increase arrindex");
            }, coindirtran);
        }
    }


    function update() {
        if(score.text>arr.length*10/3){carSpeed=3;}
        else if(score.text>arr.length*20/3){carSpeed=4;}
        if(changebackgroung){
            stage.removeChild(bg,bg2);
            bg = new createjs.Bitmap(backgrounddark);
            bg2 = new createjs.Bitmap(backgrounddark);
            bg2.y = stageHeight*-1;
            console.log("changebg "+bg);
            stage.addChild(bg, bg2, score, coins, car,scoreinfo);
            changebackgroung=false;
        }
        bg.y += carSpeed;
        bg2.y += carSpeed;

        if (bg.y >= stageHeight) {bg.y = stageHeight*-1;}
        else if (bg2.y >= stageHeight) {bg2.y = stageHeight*-1;}

        moveCar();
        manageCoins();
        manageDirts();
        stage.update();
    }

    function moveCar() {
        // Do nothing until init
        if (!mousePosition) {return;}
        // 55 = half car image width
        var position = Math.round(mousePosition - 55);
        // Slow movement
        var speed = 6;//x direction
        if (car.x - position < speed*-1) {position = car.x + speed;}
        else if (car.x - position > speed) {position = car.x - speed;}
        // Borders
        if (position < 125) {position = 125;}
        else if (position > 608) {position = 608;}
        car.x = position;
    }

    function manageCoins() {// move the coins
        for (var j = 0; j < coins.children.length; j++) {
            var coin = coins.children[j];
            coin.y += carSpeed;
//borders
            if (coin.y > stageHeight -10) {coins.removeChildAt(j);}
//collect the coins
            if (coin.y > stageHeight - 180) {
                if (coin.x + 60 > car.x && coin.x < car.x + 105) {
                    var newScore=parseInt(score.text);
                    if (coinSlots[side + 1] === coin.x) {
                        if(arrindex>0 && arrindex<arr.length){console.log("arrindex "+arrindex);
                            indexsave.push(arrindex-1);}
                        newScore+=10;
                    }
                    coins.removeChildAt(j);
                    score.text = newScore;
                    console.log(score.text);
                }
            }

        }

    }

    function manageDirts() {//move the dirts
        for (var j = 0; j < dirts.children.length; j++) {
            var dirt = dirts.children[j];
            dirt.y += carSpeed;
            if (dirt.y > stageHeight ) {
                dirts.removeChildAt(j);
            }
        }

    }

    function addCoin(arrindex) {//create the coins
//     console.log('addCoin', isSideCoin);
        createsound(arrindex);
        var coinBitmapleft = new createjs.Bitmap(coinImage);
        var coinBitmapright = new createjs.Bitmap(coinImage);
        scale = 0.5;
        //    slot = Math.ceil(Math.random() + 0.5);
        slotleft =1;
        slotright=2;

        coinBitmapleft .scaleX = scale;
        coinBitmapright.scaleX = scale;
        coinBitmapleft .scaleY = scale;
        coinBitmapright.scaleY = scale;
        coinBitmapleft .x = coinSlots[slotleft];
        coinBitmapright.x = coinSlots[slotright];
        coinBitmapleft .y = 0;
        coinBitmapright.y = 0;

        coins.addChild(coinBitmapleft );
        coins.addChild(coinBitmapright);
        stage.update();
    }

    function addDirt(side) {
        // create the dirts
        var dirtBitmap = new createjs.Bitmap(dirtImage);
        var scale = 0.2;
        var slot = 1-side;

        dirtBitmap.scaleX = scale;
        dirtBitmap.scaleY = scale;

        dirtBitmap.x = dirtSlots[slot];
        dirtBitmap.y = 0;

        dirts.addChild(dirtBitmap);
        stage.update();

    }

    function createsound(arrindex){
        if(arrindex<arr.length) {
            gainNode.disconnect();

            volume = 10 ^ (arr[arrindex][2] * 1 / 20);
            freq = arr[arrindex][0] * 1000;
            side = arr[arrindex][1];
            oscillator.frequency.value = freq;
            gainNode.gain.value = volume;
            silence.connect(merger, 0, 1 - side);
            oscillator.frequency.value = freq;
            gainNode.connect(merger, 0, side);

            console.log("side: " + side+"  , create sound : Freq" + freq);
        }
    }

    $scope.$on('$stateChangeStart', function (event, next, current) {
        oscillator.disconnect();
    });

});