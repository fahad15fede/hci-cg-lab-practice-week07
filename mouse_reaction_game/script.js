const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const difficulty = document.getElementById("difficulty");
const btnColor = document.getElementById("btnColor");

const greenBtn = document.getElementById("greenBtn");
// const redBtn = document.getElementById("redBtn");

const result = document.getElementById("result");
const gameArea = document.getElementById("gameArea");

const store_btn = document.getElementById("store_to_csv");

const distanceBox = document.getElementById("distanceBox");
distanceBox.style.display = "none";

let bestTimeDisplay = document.getElementById("bestTime");
let avgTimeDisplay = document.getElementById("AvgTime");

let bestTime = Infinity;
let totalTime = 0;

let trials = [];
let trials_display = document.getElementById("trialCounter");
let startTime, endTime;

let startPoint = {x:0, y:0};

let mouseX = 0;
let mouseY = 0;

let gameActive = false;

document.addEventListener("mousemove", (e) => {

    if(!gameActive) return;

    mouseX = e.clientX;
    mouseY = e.clientY;

    updateDistanceDisplay();
});

function easyPosition(button){
    button.style.left = 600 + "px";
    button.style.top = 400 + "px";
}

function mediumPosition(button){
    button.style.left = 900 + "px";
    button.style.top = 400 + "px";
}

function hardPosition(button){
    button.style.left = 1100 + "px";
    button.style.top = 400 + "px";
}


function resetGame(){ 

    greenBtn.style.display = "none";
    // redBtn.style.display = "none";
    // leave result text intact; it will be cleared when a new game starts
}
function resetStats(){
    trials = [];
    totalTime = 0;
    bestTime = Infinity;
    hits = 0;
    misses = 0;

    bestTimeDisplay.textContent = 0;
    avgTimeDisplay.textContent = 0;
    trials_display.textContent = 0;
}

difficulty.addEventListener("change", ()=>{
    const mode = difficulty.value;

    if(mode === "easy"){
        difficulty.style.backgroundColor = "green";
        difficulty.style.color = "white";
    }

    else if(mode === "medium"){
        difficulty.style.backgroundColor = "orange";
        difficulty.style.color = "white";
    }

    else if(mode === "hard"){
        difficulty.style.backgroundColor = "red";
        difficulty.style.color = "white";
    }
 })

btnColor.addEventListener("change", ()=>{

    const color = btnColor.value;

    if(color === "greenClr"){
        greenBtn.style.backgroundColor = "green";
        greenBtn.style.color = "white";
        btnColor.style.backgroundColor = "green";
        btnColor.style.color = "white";
    }
    else if(color === "yellowClr"){
        greenBtn.style.backgroundColor = "yellow";
        greenBtn.style.color = "black";
        btnColor.style.backgroundColor = "yellow";
        btnColor.style.color = "black";
    }
 })


startBtn.addEventListener("click", (e) => {

    gameActive=true;
    distanceBox.style.display = "block";

    startPoint.x = e.clientX;
    startPoint.y = e.clientY;

    // clear previous outcome and hide any buttons
    resetGame();
    startTime = performance.now();

    const mode = difficulty.value;

    if(mode === "easy"){

        greenBtn.style.display = "block";
        easyPosition(greenBtn);

    }

    else if(mode === "medium"){


        greenBtn.style.display = "block";
        // redBtn.style.display = "block";

        mediumPosition(greenBtn);

    }

    else if(mode === "hard"){
        

        greenBtn.style.display = "block";
        hardPosition(greenBtn);

    }

});

resetBtn.addEventListener("click", ()=>{
    resetStats();
    resetGame();
})


greenBtn.addEventListener("click", () => {

    trials_display.textContent = trials.length+1;;
    endTime = performance.now();

    let rt = (endTime - startTime);

    //Best time updation
    if(rt < bestTime){
            bestTime=rt;
    }
    //Total time updation
    totalTime+=rt;
    //Dispalying avg and best time
    bestTimeDisplay.textContent = (bestTime === Infinity) ? 0 : bestTime.toFixed(1);
    avgTimeDisplay.textContent = ((totalTime/trials.length)===Infinity)?bestTime.toFixed(1):((totalTime/trials.length)).toFixed(1);

    let distance = determineDistance(greenBtn, startBtn);
    let widthTarget = greenBtn.offsetWidth;
    let ID = calculateIndexOfDifficulty(distance, widthTarget);
    let condition = `D${Math.round(distance)}_W${Math.round(widthTarget)}`;


    trials.push({
        trial_index: trials.length + 1,
        condition_id: condition,
        Distance_px: distance,
        Width_px: widthTarget,
        Mt_ms: rt,
        best_time: bestTime,
        avg_time: totalTime/trials.length,
        ID_bits: ID,
        hit : 1,
        button_pushed:btnColor.value,
        timestamp_iso: new Date().toISOString()
    });

    gameActive=false;
    distanceBox.style.display = "none";

    resetGame();

});

function calculateDistanceOfPointer(){

    const dx = mouseX - startPoint.x;
    const dy = mouseY - startPoint.y;

    return Math.sqrt(dx*dx+dy*dy);
}

function updateDistanceDisplay(){

    let dist = calculateDistanceOfPointer();

    distanceBox.textContent = Math.round(dist)+"px";

    distanceBox.style.left = (mouseX+50)+"px";
    distanceBox.style.top = (mouseY+10)+"px";

}


// redBtn.addEventListener("click", () => {

//    endTime = performance.now();

//     let rt = (endTime - startTime);

//     rt += 0.5; // 500ms penalty

//     let distance = calculateDistance(startBtn);
//     let widthTarget = redBtn.offsetWidth;
//     let ID = calculateIndexOfDifficulty(distance, widthTarget);
//     let condition = `D${Math.round(distance)}_W${Math.round(widthTarget)}`;


//     trials.push({
//         trial_index: trials.length + 1,
//         condition_id: condition,
//         Distance_px: distance,
//         Width_px: widthTarget,
//         Mt_ms: rt,
//         ID_bits: ID,
//         hit : 0,
//         button_pushed:"red",
//         timestamp_iso: new Date().toISOString()
//     });

//     result.textContent = "YOU LOSE ❌";
//     resetGame();

// });


 // for mt = a+b(log2(d/w+1))  or mt = a + b(ID)


function determineDistance(button1, button2){

    const target = button1.getBoundingClientRect();
    const start = button2.getBoundingClientRect();



    const targetX = target.left + target.width / 2;
    const targetY = target.top + target.height / 2;

    const startX = start.left + start.width / 2;
    const startY = start.top + start.height / 2;

    const dx = targetX-startX;
    const dy = targetY-startY;

    return Math.sqrt(dx*dx + dy*dy);

}


function calculateIndexOfDifficulty(distance, width){

    return Math.log2(distance/width+1);
}

//store to excel file
function storeToCSV(){
    let csv = "Trial, Condition_ID, Distance, Width, MT, best_time, avg_time, ID, hit, Button, timestamp\n";

    trials.forEach(t =>{
        csv+=`${t.trial_index}, ${t.condition_id}, ${t.Distance_px.toFixed(2)}, ${t.Width_px.toFixed(3)}, ${t.Mt_ms.toFixed(1)}, ${t.best_time.toFixed(1)}, ${t.avg_time.toFixed(1)}, ${t.ID_bits.toFixed(3)}, ${t.hit}, ${t.button_pushed}, ${t.timestamp_iso}\n`;
    });

    const blob = new Blob([csv], {type:"text/csv"});
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href= url;
    a.download = "fitts_law_data_b23110006093.csv";
    a.click();

    URL.revokeObjectURL(url);

}

store_btn.addEventListener("click", ()=> storeToCSV());










