let card_container = document.querySelector(".card_container");
let input_search = document.getElementById("input_search");
let search_btn = document.getElementById("search_btn");

fetch("https://jsonplaceholder.typicode.com/photos")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    for (let i = 0; i < 5; i++) {
      console.log(data[i]);

      let div = document.createElement("div");
      div.className = "card";
      div.innerHTML = `
            <img src="https://picsum.photos/seed/picsum/200/150" alt="">
            <h4 class="title_api">${data[i].title}</h4>
            <h3><u>ID:</u>${data[i].id}</h3>
        `;

      card_container.appendChild(div);
    }
  });

search_btn.addEventListener("click", function () {
  console.log(input_search.value);
  
  fetch("https://jsonplaceholder.typicode.com/photos")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      for (let i = 0; i < 5; i++) {
        if (data[i].id == input_search.value) {
          card_container.innerHTML = "";
          let div = document.createElement("div");
          div.className = "card";
          div.innerHTML = `
            <img src="https://picsum.photos/seed/picsum/200/150" alt="">
            <h4 class="title_api">${data[i].title}</h4>
            <h3><u>ID:</u>${data[i].id}</h3>
        `;
          card_container.appendChild(div);
        }
      }
    });
});

// Có 4 phương để gọi API:
// - GET: Lấy thông tin từ API (Gọi và lấy dữ liệu)
// - POST: Gửi thông tin cho server (Tạo mới, thêm mới)
// - PUT: Cập nhật thông tin
// - DELETE: Xoá

// Để gọi 1 API thì ta dùng hàm: fetch("url") => Phương thức mặc định là GET
// Hướng dẫn xử lý giá trị trả về sau khi fetch
