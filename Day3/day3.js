let person = {
  name: "phuong",
  age: 10,
};

// Function có return
function PI(x, a) {
  // x là tham số
  return 3.14 + x - a;
}

// const PI = (x, a) => {
//     return 3.14 + x - a
// }

// const PI = (x, a) => 3.14 + x - a;

// PI();
// console.log(PI(10, 20));

// f(x) = x + 2x + 3
// f(3) = 3 + 2.3 + 3

/////////////////////////////////////////// Destrucring:
// let name = person.name
// let age = person.age
// Destruring 1 object: const { key1, key2, ... } = object
// const { name, age } = person;
// console.log(name);
// console.log(age);

// const numbers = [12, 47, 3, 89, 25, 61, 7, 34];

// const [ sim_so_dep ] = numbers
// console.log(sim_so_dep);

// Arrow Function
function printHello() {
  console.log("Hello");
}

printHello();

let t = 10;
// function doubleValue() {
//     t = t * 2
// }

// Arrow function
const doubleValue = (p, k) => {
  t = t * 2 + p - k;
};

doubleValue(100);

console.log(t);

const company = {
  name: "TechCorp",
  founded: 2010,
  location: {
    city: "San Francisco",
    country: "USA",
    address: {
      street: "123 Market Street",
      zip: "94105",
    },
  },
  employees: [
    {
      id: 1,
      fullName: "Alice Johnson",
      position: "Software Engineer",
      skills: ["JavaScript", "React", "Node.js"],
      contact: {
        email: "alice@techcorp.com",
        phone: "123-456-7890",
      },
    },
    {
      id: 2,
      fullName: "Bob Smith",
      position: "DevOps Engineer",
      skills: ["AWS", "Docker", "Kubernetes"],
      contact: {
        email: "bob@techcorp.com",
        phone: "987-654-3210",
      },
    },
  ],
  products: [
    {
      id: "p1",
      name: "TechCloud",
      price: 99.99,
      features: ["Scalable", "Secure", "Fast"],
    },
    {
      id: "p2",
      name: "TechAnalytics",
      price: 49.99,
      features: ["Real-time", "Customizable"],
    },
  ],
  ceo: {
    name: "Clara Martinez",
    age: 45,
    contact: {
      email: "clara@techcorp.com",
    },
  },
};

// const {
//   products: [product1, product2],
// } = company;

// const {features: [value1, value2]} = product1
// console.log(value2);

let additonalInfo = {
    favor: ["football", "basketball"],
    job: "Teacher"
}

let person1 = {
    name: "phuong",
    age: 123,
}


// person1.favor = additonalInfo.favor
// person1.job = additonalInfo.job

// spread
let newObject = {
    ...person1,
    ...additonalInfo
}
console.log(newObject);

const features = ["football", "basketball"]
const numbers = [12, 47, 3, 89, 25, 61, 7, 34, ...features];

let myInfor = {
    name: "phuong",
    age: 12
}

/**
 * Không thể lưu object trực tiếp vào localStorage
 * Chỉ đc phép lưu giá trị ở dạng string
 * object thường -> object ở dạng string
 * -> JSON.stringify(object gốc)
 * object ở dạng string -> object thường
 * -> JSON.parse(object dạng string)
 */

let object_string = JSON.stringify(myInfor)
localStorage.setItem("Information", object_string)

let value_from_localStorage = localStorage.getItem("Information")
value_from_localStorage = JSON.parse(value_from_localStorage)
console.log(value_from_localStorage.age);
