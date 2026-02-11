
let count = 0;
let target = 210;
let speed = 50;

let timer = setInterval (() => {
    count++;
    document.querySelector('.class210'). textContent = count + 'k';
    if (count >= target) clearInterval(timer);
}, speed);

let count2 = 0;
let target2 = 450;
let speed2 = 50;

let timer2 = setInterval (() => {
    count2++;
    document.querySelector('.class450'). textContent = count2 ;
    if (count2 >= target2) clearInterval(timer2);
}, speed);



