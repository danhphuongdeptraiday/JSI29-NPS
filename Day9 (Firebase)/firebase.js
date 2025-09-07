// Import the functions you need from the SDKs you need
import {
  get,
  getDatabase,
  set,
  ref,
  update,
  remove,
} from "https://www.gstatic.com/firebasejs/10.5.2/firebase-database.js";

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-app.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCPGwDCa6CAHxCYnxIfcED9ht9J0HhqnkA",
  authDomain: "jsi29-3400e.firebaseapp.com",
  projectId: "jsi29-3400e",
  storageBucket: "jsi29-3400e.firebasestorage.app",
  messagingSenderId: "739394496662",
  appId: "1:739394496662:web:543fdda1d8ed9a45defab7",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// DOM
let input_image = document.getElementById("input_image");
let input_name = document.getElementById("input_name");
let input_price = document.getElementById("input_price");
let input_description = document.getElementById("input_description");

let addBtn = document.getElementById("addBtn");
// CRUD: Create, Read, Update, Delete
// Create
addBtn.addEventListener("click", function () {
  if (
    !input_image.value ||
    !input_name.value ||
    !input_price.value ||
    !input_description.value
  ) {
    alert("Bạn đang nhập thiếu trường thuông tin");
    return;
  }

  const id = window.uuidv4()

  set(ref(database, "users/" + id), {
    id: id,
    image: input_image.value,
    name: input_name.value,
    price: input_price.value,
    description: input_description.value,
  });
  alert("Tạo thành công");
});

let getAllBtn = document.getElementById("getAllBtn")
getAllBtn.addEventListener("click", function() {
    get(ref(database, "users")).then((snap) => {
        let data = Object.values(snap.val())
        console.log(snap.val())
        console.log(data);
        
    })
})