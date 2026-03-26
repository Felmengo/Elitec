let KEY_SPACE =  false; 
let KEY_UP = false; 
let KEY_DOWN = false; 
let KEY_RIGHT = false; 
let KEY_LEFT = false; 
let count = 0; // count = Points score
let shotinterval;
let canvas; // Canvas main Game
let ctx;
let lp = 10;




let backgroundImage = new Image();
let rocket = {
    x: 50,
    y: 200,
    width: 100,
    height: 60,
    src: 'img/rocket.png'
};



let ufos = [];

let shots = [];

let loyals = [];

let healboxs = [];



document.onkeydown = function (e) { // Keyboard Keys ass: True
    console.log(e.keyCode);
    if (e.keyCode == 32) { // Spacebar pressed
        KEY_SPACE = true;
    }

    if (e.keyCode == 38) { // Pushed upwards    38 = UP
        KEY_UP = true;
    }

    if (e.keyCode == 40) { // Pressed down 40 = down
        KEY_DOWN = true;
    }

    if (e.keyCode == 37) { // Pushed to the left  37 = left
        KEY_LEFT = true;
    }

    if (e.keyCode == 39) { // Pushed to the right  39 = right
        KEY_RIGHT = true;
    }

    if (e.keyCode == 69 ){ // Pause Game        69 = Pause
        GameStop_E = true;
    }

}

document.onkeyup = function(e){ // Keyboard Keys as: False
    if (e.keyCode == 32) { // spacebar released
        KEY_SPACE = false;  
    }

    if (e.keyCode == 38) { // released upwards
        KEY_UP = false;
    }

    if (e.keyCode == 37) { // Release to the left 
        KEY_LEFT = false;
    }

    if (e.keyCode == 39) { // Release to the right
        KEY_RIGHT = false;
    }

    if (e.keyCode == 40) { // released downwards
        KEY_DOWN = false;
    }

    if (e.keyCode == 69 ){ // Game continues
        GameStop_E = false;
    }

}



function startGame() { // Game begins
    canvas  = document.getElementById ("canvas1");
     
    ctx = canvas.getContext('2d');

   

    
   
    
    // Images are loading
    loadImages(); // Interval 1000 = 1Sec
    setInterval(update, 1000 / 25); // FPS
    setInterval(createUfos, 1500);
    setInterval(createLoyals, 5000);
    setInterval(createHealboxs, 60000);
   
    setInterval(checkForCollion_Ufo, 1000 / 25);
    setInterval(checkForCollion_Loyal, 1000 / 25);
    setInterval(checkForCollion_Healbox, 1000 / 25);
    setInterval(checkForShots, 1000 / 2);
    
    

       
    draw();
    // calculate
}       
 


            //CheckForCollion


            
function checkForCollion_Ufo(){       // Rocket touches UFO
    ufos.forEach(function(ufo) { 
    if(rocket.x + rocket.width > ufo.x
    && rocket.y + rocket.height > ufo.y
    && rocket.x < ufo.x
    && rocket.y < ufo.y + ufo.height
    ){  
    
    lp -= 1;   // Life is being taken away
    document.getElementById("LP").innerHTML = `LP: ${lp}`;
   
    rocket.img.src ='img/rocketdmg.png' // rocket damage image is being executed
    
    setTimeout(() => { // Timeout of the rocket's damage image, until the "normal" rocket image appears.
    rocket.img.src ='img/rocket.png'
    }, 250); 
    
    
    console.log('Collion!!!')                                                
    ufos = ufos.filter(u => u != ufo);
           

    } if (lp == 0){ // If lives are 0, reload document
    rocket.img.src ='img/boom.png'
    console.log('Collion!!!')
    location.reload(true);   
    }



    
    shots.forEach(function(shot){ // Shot hits UFO
    if(shot.x + shot.width > ufo.x &&
       shot.y + shot.height > ufo.y &&
       shot.x < ufo.x &&
       shot.y < ufo.y + ufo.height    
    ){
    ufo.hit = true;
    
    setTimeout(() => { // Time out of the shot image during UFO contact
             shots = shots.filter(s => s != shot);
            }, 10);

    count++; // Kills are increased
    document.getElementById("Points").innerHTML = `Points: ${count}`;     


    ufo.img.src ='img/boom.png';
           
    console.log('Collion!!!')   
            
    setTimeout(() => { // Tiomeout of the UFO upon contact with the shot
    ufos = ufos.filter(u => u != ufo);
    }, 150);                     
        
    }})})}; 

function checkForCollion_Loyal(){   // rocket touches loyal
    loyals.forEach(function(loyal) { 
    if(rocket.x + rocket.width > loyal.x
    && rocket.y + rocket.height > loyal.y
    && rocket.x < loyal.x
    && rocket.y < loyal.y + loyal.height
    ){  

    lp -= 1; // Life is being taken away
    document.getElementById("LP").innerHTML = `LP: ${lp}`;
    
    rocket.img.src ='img/rocketdmg.png' // rocket Damage Image is being executed
    
    setTimeout(() => { // Timeout of the damage image of the rocket up to the "regular" image
    rocket.img.src ='img/rocket.png'
    }, 250); 
    
    console.log('Collion!!!')                                                          
    loyals = loyals.filter(l => l != loyal);



    }if (lp == 0){
       
    rocket.img.src ='img/boom.png'  
    console.log('Collion!!!') 
    location.reload(true);
    }

    
           
             
      
 shots.forEach(function(shot){ // Shot hits Loyal
        if(shot.x + shot.width > loyal.x &&
           shot.y + shot.height > loyal.y &&
           shot.x < loyal.x &&
           shot.y < loyal.y + loyal.height    
          ){
            loyal.hit = true; 

            setTimeout(() => {
             shots = shots.filter(s => s != shot);
            }, 10);

            count+=10;
            document.getElementById("Points").innerHTML = `Points: ${count}`     
            loyal.img.src ='img/boom.png';
            
            console.log('Collion!!!')
           
            
            setTimeout(() => {
             loyals = loyals.filter(l => l != loyal);
            }, 150);        
 }})})};    

function checkForCollion_Healbox(){ // rocket touches heartbox
    healboxs.forEach(function(healbox) {  
    if(rocket.x + rocket.width > healbox.x
    && rocket.y + rocket.height > healbox.y
    && rocket.x < healbox.x
    && rocket.y < healbox.y + healbox.height
    ){  

    lp += 1; // Lp +1
    document.getElementById("LP").innerHTML = `LP: ${lp}`;

    rocket.img.src ='img/rocketHeal.png' // rocket Heal image is being executed
    
    setTimeout(() => { // Timeout of the rocket's damage image, until the "normal" rocket image appears.
    rocket.img.src ='img/rocket.png'
    }, 250);   

    console.log('Collion!!!')                                                          
    healboxs = healboxs.filter(h => h != healbox); 
    }})};

    

            //Create Objects
function createUfos() { // Ufo Object
    let ufo = {
        x: 1300,
        y: Math.random() *700,
        width: 100,
        height: 50,
        src: 'img/ufo.png',
        img: new Image()
    };
    ufo.img.src = ufo.src; // Loading UFO image
    ufos.push(ufo);

}

function createLoyals() { // Loyal object
    let loyal = {
        x: 1300,
        y: Math.random() *490,
        width: 100,
        height: 40,
        src: 'img/loyal.png',
        img: new Image()
    };
    loyal.img.src = loyal.src; // loyal image is loading 
    loyals.push(loyal);
}


function createHealboxs() { // Healbox Object
    let healbox = {
     x: Math.random() *1200,
     y: Math.random() *800,   
     width: 20,
     height: 20,
     src:'img/healbox.png',
     img: new Image()
    };
    healbox.img.src = healbox.src; // healingbox image is loading
    healboxs.push(healbox);
}



            //CheckForShots
function checkForShots() { // Shot object. (Shot = shot is the same)
    if(KEY_SPACE){
        let shot = {
            x: rocket.x + 79, 
            y: rocket.y + 29,
            width: 20,
            height: 4,
            src: 'img/shot.png',
            img: new Image()
            
            
        };
        shot.img.src = shot.src // Laser image is loading..
        shots.push(shot);
        setTimeout(() => { //Time: how long does the shot last before it disappears?
             shots = shots.filter(s => s != shot);
            }, 2800);


            
    }
    
}





function update() {  // Speed ​​of movement (rocket, ufo, loyals, shots)

    if(KEY_UP){
        rocket.y -= 8;
    }

    if(KEY_DOWN){
        rocket.y += 8;
    }

    if(KEY_RIGHT){
        rocket.x += 8;
    }

    if(KEY_LEFT){
        rocket.x -= 8;
    }

  

    ufos.forEach(function(ufo){
        ufo.x -= 5;
    });

    loyals.forEach(function(loyal){
        loyal.x -= 2;
    });

    shots.forEach(function(shot){
        shot.x += 15;
        
    });

   
}

function loadImages(){ // Background and rocket.img are loading

    backgroundImage.src = 'img/space.jpg'
    rocket.img = new Image();
    rocket.img.src = rocket.src;
    
}

function draw(){ // Everything is drawn here 

    ctx.drawImage(backgroundImage, 0, 0, );
    ctx.drawImage(rocket.img, rocket.x, rocket.y, rocket.width, rocket.height);
   
    ufos.forEach(function(ufo){
        ctx.drawImage(ufo.img, ufo.x, ufo.y, ufo.width, ufo.height);
    });

    loyals.forEach(function(loyal){
        ctx.drawImage(loyal.img, loyal.x, loyal.y, loyal.width, loyal.height);
    });

    healboxs.forEach(function(healbox){
        ctx.drawImage(healbox.img, healbox.x, healbox.y, healbox.width, healbox.height);
    });

    shots.forEach(function(shot){
        ctx.drawImage(shot.img, shot.x, shot.y, shot.width, shot.height);
    });
    
    

    requestAnimationFrame(draw);
}