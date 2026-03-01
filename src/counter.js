export function setupCounter(element) {
  let counter = 0
  const setCounter = (count) => {
    counter = count
    element.innerHTML = `count is ${counter}`
  }
  element.addEventListener('click', () => setCounter(counter + 1))
  setCounter(0)
}
// У файлі main.js
import validator from "validator";

console.log(
  "Is mango@mail.com a valid email?: ",
  validator.isEmail("mango@mail.com")
); // Is mango@mail.com a valid email?: true

console.log(
  "Is Mangodogmail.com a valid email?: ",
  validator.isEmail("Mangodogmail.com".toLocaleLowerCase())
); // Is mango@mail.com a valid email?: false


const user = {
  name: 'Alex',
  age: 25,
  skills: ['HTML', 'CSS', 'JS'],
};

const jsonStringfy = JSON.stringify(user)
const jsonPars = JSON.parse(jsonStringfy)
console.log(jsonPars)







