var stopbtn= document.getElementById('stop');
var startbtn= document.getElementById('start');

let seconds=0;
let minutes=0;
let hours=0;
let leadingseconds='0';
let leadingminutes=0;
let leadinghours=0;
let state= 'pause';
let myinterval=null;

function stopwatch(){
    seconds++;
    if(seconds/60 ===1){
        seconds=0;
        minutes++
    }
    if(minutes/60 ===1){
        minutes=0;
        hours++;
    }

    if(seconds<10){
        leadingseconds = '0'+ seconds.toString();
    }
    else{
        leadingseconds=seconds;
    }
     if(minutes<10){
        leadingminutes = '0'+ minutes.toString();
    }
    else{
        leadingminutes=minutes;
    }
     if(hours<10){
        leadinghours = '0'+ hours.toString();
    }
    else{
        leadinghours=hours;
    }
let displaytimer= document.getElementById('timer').innerText= leadinghours+':'+leadingminutes+':'+leadingseconds;

 
}
//

   startbtn.addEventListener('click',function(){
           if(state==='pause'){
             myinterval= window.setInterval(stopwatch,1000);
               startbtn.innerHTML=` <button id="pause"> <i class="fa fa-pause"></i></button>`;
               state= 'start';
           }
           else{
            window.clearInterval(myinterval);
             startbtn.innerHTML=` <button id="start"> <i class="fa fa-play"></i></button>`;
             state='pause';
           }
   }) 

   stopbtn.addEventListener('click',function(){
        window.clearInterval(myinterval);
        document.getElementById('timer').innerText= "00:00:00";
        myinterval=null;
        seconds=0;
        minutes=0;
        hours=0;
        if(state==='start'){
              startbtn.innerHTML=` <button id="start"> <i class="fa fa-play"></i></button>`;
              state='pause';
        }

   })