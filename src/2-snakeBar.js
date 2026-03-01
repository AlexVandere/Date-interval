// Описаний у документації
import iziToast from "izitoast";
// Додатковий імпорт стилів
import "izitoast/dist/css/iziToast.min.css";


const form = document.querySelector('.form')


form.addEventListener('submit',(event)=>{
 event.preventDefault()
     const delay = Number(form.elements.delay.value)
     const  radio = form.elements.state.value

    const promis = new Promise((resolve, reject) => {
    if(radio === 'fulfilled'){
        resolve(`✅ Fulfilled promise in ${delay}ms`
)
    }else{
        reject(`❌ Rejected promise in ${delay}ms`)}
        })
   setTimeout(() => {
       promis.then(value=>{
      iziToast.show(
        {
            error:'done',
            message:value
        }
      )
     }).catch(value=>{
        iziToast.error(
        {
            error:'error',
            message:value,
        
        }
      )
     })
   }, delay);
 
})