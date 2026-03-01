import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";
const btn =  document.querySelector('button[data-start]')
const days = document.querySelector('span[data-days]')
const hour = document.querySelector('span[data-hours]')
const minutes = document.querySelector('span[data-minutes]')
const seconds = document.querySelector('span[data-seconds]')
const text = document.querySelector('.timer')
const getInput = document.querySelector('#datetime-picker')


function addLeadingZero(value) {
  return String(value).padStart(2, '0');
}



const dates = new Date ()

let userSelectedDate = null

const options = {
  enableTime: true,
  time_24hr: true,
  defaultDate: new Date(),
  minuteIncrement: 1,
  onClose(selectedDates) {

   userSelectedDate= selectedDates[0]
   if(userSelectedDate <  dates  ){
iziToast.error({
    title: 'Please',
    message: 'chose Corect date',
});

    btn.setAttribute('disabled', '')
   return
   }else if(userSelectedDate > dates ){
      btn.removeAttribute('disabled')
   }

  },
 
};


 flatpickr("#datetime-picker",options);


 function convertMs(ms) {
  // Number of milliseconds per unit of time
  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  // Remaining days
  const days = Math.floor(ms / day);
  // Remaining hours
  const hours = Math.floor((ms % day) / hour);
  // Remaining minutes
  const minutes = Math.floor(((ms % day) % hour) / minute);
  // Remaining seconds
  const seconds = Math.floor((((ms % day) % hour) % minute) / second);

  return { days, hours, minutes, seconds };
}

let curent = 0 
btn.addEventListener('click',(event)=>{

   if(btn){
      btn.setAttribute('disabled', '')
      getInput.setAttribute('disabled', '')
   }

  setInterval(() => {
    const neDate = new Date()
    curent = userSelectedDate -  neDate
          if (curent <= 0) {
      clearInterval(timerId);
      days.textContent = '00';
      hour.textContent = '00';
      minutes.textContent = '00';
      seconds.textContent = '00';
     
    }

   const full =convertMs(curent)
      
  days.textContent = addLeadingZero(full.days)
  hour.textContent = addLeadingZero(full.hours)
  minutes.textContent = addLeadingZero(full.minutes)
  seconds.textContent =addLeadingZero(full.seconds)
 

  }, 1000);

})

    
