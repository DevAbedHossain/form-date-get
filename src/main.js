// const name = document.querySelector("#name");

// name.onfocus = (event) => {
//   event.target.nextElementSibling.nextElementSibling.nextElementSibling.nextElementSibling.innerHTML =
//     "Hello I am focus.";
// };

// // name.onblur = (event) => {
// //   event.target.nextElementSibling.nextElementSibling.nextElementSibling.nextElementSibling.innerHTML =
// //     "Hello I am blur.";
// // };

// name.onchange = (event) => {
//   event.target.nextElementSibling.nextElementSibling.nextElementSibling.nextElementSibling.innerHTML =
//     "Hello I am Chage";
// };

// const rang = document.querySelector("#rang");
// const color = document.querySelector("#color");
// const select = document.querySelector("#select_it");
// const title_h1 = document.querySelector(".box_2 h1");

// rang.oninput = (event) => {
//   title_h1.style.fontSize = `${event.target.value}px`;
// };

// color.oninput = (event) => {
//   title_h1.style.color = `${event.target.value}`;
// };

// select.oninput = (event) => {
//   title_h1.style.fontFamily = `${event.target.value}`;
// };

const form = document.querySelector(".box_3 form");

form.onsubmit = (event) => {
  event.preventDefault();

  const form_data = new FormData(event.target);
  const { name, age, skill } = Object.fromEntries(form_data);

  if (!name || !age || !skill) {
    alert("All fields are required.");
  } else {
    console.log(`Hello ${name}, How are you. You are welcome.`);
  }
};
