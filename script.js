const clocks = [
 {timeId:"hanoi-time",dateId:"hanoi-date",canvas:"hanoi-clock",zone:"Asia/Ho_Chi_Minh"},
 {timeId:"yangon-time",dateId:"yangon-date",canvas:"yangon-clock",zone:"Asia/Yangon"},
 {timeId:"seoul-time",dateId:"seoul-date",canvas:"seoul-clock",zone:"Asia/Seoul"},
 {timeId:"tokyo-time",dateId:"tokyo-date",canvas:"tokyo-clock",zone:"Asia/Tokyo"},
 {timeId:"singapore-time",dateId:"singapore-date",canvas:"singapore-clock",zone:"Asia/Singapore"},
 {timeId:"kl-time",dateId:"kl-date",canvas:"kl-clock",zone:"Asia/Kuala_Lumpur"}
];

function updateDigital(){

    clocks.forEach(clock=>{

        const now = new Date().toLocaleString("en-US",{timeZone:clock.zone});
        const date = new Date(now);

        const h = String(date.getHours()).padStart(2,'0');
        const m = String(date.getMinutes()).padStart(2,'0');
        const s = String(date.getSeconds()).padStart(2,'0');

        document.getElementById(clock.timeId).innerText = `${h}:${m}:${s}`;

        const options = {
            weekday:"long",
            year:"numeric",
            month:"long",
            day:"numeric"
        };

        const formattedDate = date.toLocaleDateString("en-US",options);

        document.getElementById(clock.dateId).innerText = formattedDate;

    });
}

function drawClock(canvasId,zone){

    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext("2d");
    const radius = canvas.height/2;

    ctx.translate(radius,radius);

    setInterval(()=>{

        ctx.clearRect(-radius,-radius,canvas.width,canvas.height);

        drawFace(ctx,radius);
        drawNumbers(ctx,radius);

        const now = new Date().toLocaleString("en-US",{timeZone:zone});
        const date = new Date(now);

        let hour = date.getHours();
        let minute = date.getMinutes();
        let second = date.getSeconds();

        hour = hour%12;
        hour = (hour*Math.PI/6) + (minute*Math.PI/(6*60));
        drawHand(ctx,hour,radius*0.5,6);

        minute = (minute*Math.PI/30);
        drawHand(ctx,minute,radius*0.7,4);

        second = (second*Math.PI/30);
        drawHand(ctx,second,radius*0.8,2,"red");

    },1000);
}

function drawFace(ctx,radius){

    ctx.beginPath();
    ctx.arc(0,0,radius*0.9,0,2*Math.PI);
    ctx.fillStyle="white";
    ctx.fill();

    ctx.strokeStyle="#4a6cf7";
    ctx.lineWidth=6;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0,0,5,0,2*Math.PI);
    ctx.fillStyle="#4a6cf7";
    ctx.fill();
}

function drawNumbers(ctx,radius){

    ctx.font = radius*0.15 + "px Arial";
    ctx.textBaseline="middle";
    ctx.textAlign="center";

    for(let num=1; num<=12; num++){

        let ang = num*Math.PI/6;

        ctx.rotate(ang);
        ctx.translate(0,-radius*0.75);
        ctx.rotate(-ang);

        ctx.fillText(num.toString(),0,0);

        ctx.rotate(ang);
        ctx.translate(0,radius*0.75);
        ctx.rotate(-ang);
    }
}

function drawHand(ctx,pos,length,width,color="black"){

    ctx.beginPath();
    ctx.lineWidth=width;
    ctx.lineCap="round";
    ctx.strokeStyle=color;

    ctx.moveTo(0,0);
    ctx.rotate(pos);
    ctx.lineTo(0,-length);
    ctx.stroke();
    ctx.rotate(-pos);
}

clocks.forEach(clock=>{
    drawClock(clock.canvas,clock.zone);
});

setInterval(updateDigital,1000);


const mode = document.getElementById("displayMode");

mode.addEventListener("change",function(){

    const times = document.querySelectorAll(".time");
    const canvases = document.querySelectorAll("canvas");

   if(this.value==="digital"){

    times.forEach(t=>t.classList.remove("hide"));
    canvases.forEach(c=>c.classList.add("hide"));

}

else if(this.value==="analog"){

    times.forEach(t=>t.classList.add("hide"));
    canvases.forEach(c=>c.classList.remove("hide"));

}

else{

    times.forEach(t=>t.classList.remove("hide"));
    canvases.forEach(c=>c.classList.remove("hide"));

}

});