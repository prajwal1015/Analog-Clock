"use strict";

function updateClock() {

    const hourHand = document.querySelector('.hour-hand');
    const minuteHand = document.querySelector('.minute-hand');
    const secondHand = document.querySelector('.second-hand');
    

    console.log(hourHand);



  const date = new Date();
  const seconds = Number(date.getSeconds());
  const minutes = Number(date.getMinutes());
  const hours = Number(date.getHours());
 const fractionalHour = hours + minutes / 60;
 const fraction = Number(fractionalHour% 12).toFixed(2); 

  console.log(`${fraction} ${minutes} ${seconds}`);


function angle(value) {
   
    if (value <= 30) {
        //here if in 0 to 30 sec degree start from 180 so adding 180 to the degree change per second
        return 180 + (180 / 30) * value;
    } else {
        
        let v = value - 30;
        return 1 + (179 / 30) * v;
    }
};

function angleHour(value) {
    
    
    if (fraction <= 6) {
        return 180 + (180 / 6) * fraction;
    } else {
        let v = fraction - 6;
        return 1 + (179 / 6) * v;
    }
};
  const secondsDeg = angle(seconds); 
  const minutesDeg = angle(minutes);
  const hoursDeg = angleHour(fractionalHour);

 secondHand.style.transform = `translate(-50%, 0) rotate(${secondsDeg}deg)`;
//  secondHand.style.transform = `translate(-50%, 0) rotate(0deg)`;
minuteHand.style.transform = `translate(-50%, 0) rotate(${minutesDeg }deg)`;
hourHand.style.transform = `translate(-50%, 0) rotate(${hoursDeg }deg)`;
};
updateClock();
setInterval(updateClock, 1000); 