let my_input = document.getElementById("my_input");
// let my_btn = document.querySelector(".my_btn")
// Chỉ gọi thg đầu tiên mà file phát hiện ra từ trên xuống dưới

let my_btn = document.getElementsByClassName("my_btn");
console.log(my_btn[0].innerText);
console.log(my_btn[1].innerText);

let my_list_text = document.querySelector(".my_list_text");
let count = 1;
my_btn[0].addEventListener("click", function () {
  let div = document.createElement("div");
  div.className = "line_text";
  div.innerHTML = `
    <p class="nth_list">${count}</p>
    <p class="value">${my_input.value}</p>
    <button onclick="removeFunction(this)" class="delete_button">Xoa</button>
  `;
  count = count + 1;
  // count++
  my_input.value = "";

  //   let p_nth_list = document.createElement("p");
  //   p_nth_list.className = "nth_list";
  //   p_nth_list.innerText = count;
  //   div.appendChild(p_nth_list);

  //   let p_nth_value = document.createElement("p");
  //   p_nth_value.className = "value";
  //   p_nth_value.innerText = my_input.value;
  //   div.appendChild(p_nth_value);

  my_list_text.appendChild(div);
});

// let count = 1
// my_btn[1].addEventListener("click", function() {
//     console.log(count);
//     count = count + 1
// })

// function removeFunction(button) {
//     button.parentElement.remove()
// }

// let ng_dep_trai_nhat_lop = "Phuong";
// let output = document.querySelector(".output");
// output.innerHTML = "<h1>hello ca lop</h1>"
// output.innerHTML = "<h1>hello" + ng_dep_trai_nhat_lop + "</h1>"
// output.innerHTML = "<h1>hello ${ng_dep_trai_nhat_lop}</h1>";
// template string
// output.innerText = "<h1>hello ca lop</h1>"

