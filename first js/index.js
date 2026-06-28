/* declaration and match the btn and exact tags */

let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let btn_creat = document.getElementById("btn_creat");
let mode = "creat";
let temp;

/* check if the matches is valid or not */
// console.log(title,price,taxes,ads,discount,total,count,category,btn_creat)
//first function
//get total

function GetTotal() {
  let result;
  if (price.value != "") {
    result =
      Number(price.value) +
      Number(taxes.value) +
      Number(ads.value) -
      Number(discount.value);
    total.innerHTML = result;
    total.style.backgroundColor = "green";
  } else {
    total.innerHTML = "";
    total.style.backgroundColor = "red";
  }
}
// console.log(GetTotal());

//creat product

let arrdata;
if (localStorage.product != null) {
  arrdata = JSON.parse(localStorage.product);
} else {
  arrdata = [];
}

//creat function

btn_creat.onclick = function () {
  let newproduct = {
    title: title.value,
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    count: count.value,
    category: category.value,
    total: total.innerHTML,
  };

  if (mode === "creat") {
    if (newproduct.count > 1) {
      for (let i = 0; i < newproduct.count; i++) {
        arrdata.push(newproduct);
      }
    } else {
      arrdata.push(newproduct);
    }
  } else {
    arrdata[temp] = newproduct;
    mode = "creat";
    btn_creat.innerHTML = "creat";
    count.style.display = "block";
  }
  //   save localStorage
  localStorage.setItem("product", JSON.stringify(arrdata));

  ClearData();
  GetTotal();
  Read_Data();
};

// localStorage.clear()

// clear input
function ClearData() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  total.innerHTML = "";
  count.value = "";
  category.value = "";
  search.value = "";
}

//read

function Read_Data() {
  let table = "";
  for (let i = 0; i < arrdata.length; i++) {
    table += `  
    <tr>
    <td>${i}</td>
    <td>${arrdata[i].title}</td>
    <td>${arrdata[i].price}</td>
    <td>${arrdata[i].taxes}</td>
    <td>${arrdata[i].ads}</td>
    <td>${arrdata[i].discount}</td>
    <td>${arrdata[i].total}</td>
    <td>${arrdata[i].count}</td>
    <td>${arrdata[i].category}</td>
    <td><button id="delet" onclick = "DeletData ( ${i} )" >delet</button></td>
    <td><button id="uppdate" onclick="UppdateData(${i})" >uppdate</button></td>
    </tr>
    
    `;
  }
  tbody = document.getElementById("tbody");
  tbody.innerHTML = table; /* i do not understand this yet */
  let btndelet = document.getElementById("cont_delets");
  if (arrdata.length > 0) {
    btndelet.innerHTML = `     
      <td><button onclick="DeletAll()">delet all ${arrdata.length} </button></td>               
      `;
  } else {
    btndelet.innerHTML = "";
  }
}

Read_Data(); //why when i make this befor the declaration of array the localStorage.clear() does not work

//delet

function DeletData(i) {
  arrdata.splice(i, 1);
  localStorage.product = JSON.stringify(arrdata);
  Read_Data();
}

//delet all

function DeletAll() {
  arrdata = [];
  localStorage.removeItem("product");
  Read_Data();
}

//count

//uppdate
function UppdateData(i) {
  title.value = arrdata[i].title;
  price.value = arrdata[i].price;
  taxes.value = arrdata[i].taxes;
  ads.value = arrdata[i].ads;
  discount.value = arrdata[i].discount;
  category.value = arrdata[i].category;
  GetTotal();
  count.style.display = "none";
  btn_creat.innerHTML = "uppdate";
  title.focus();
  mode = "update";
  temp = i;

  scroll({
    top: 0,
    behavior: "smooth",
  });
}

//search

let mode_search = "by_title";

function GetSearchMode(id) {
  let search = document.getElementById("search");
  search.focus();
  mode_search = id;

  if (mode_search === "by_title") {
    search.placeholder = "search by title";
  } else {
    search.placeholder = "search by category";
  }
}

function Search(value) {
  let table = "";
  if (mode_search === "by_title") {
    for (let i = 0; i < arrdata.length; i++) {
      if (arrdata[i].title.includes(value)) {
        table += `  
            <tr>
            <td>${i}</td>
            <td>${arrdata[i].title}</td>
            <td>${arrdata[i].price}</td>
            <td>${arrdata[i].taxes}</td>
            <td>${arrdata[i].ads}</td>
            <td>${arrdata[i].discount}</td>
            <td>${arrdata[i].total}</td>
            <td>${arrdata[i].count}</td>
            <td>${arrdata[i].category}</td>
            <td><button id="delet" onclick = "DeletData ( ${i} )" >delet</button></td>
            <td><button id="uppdate" onclick="UppdateData(${i})" >uppdate</button></td>
            </tr>
            
            `;
      }
    }
  } else {
    for (let i = 0; i < arrdata.length; i++) {
      if (arrdata[i].category.includes(value)) {
        table += `  
            <tr>
            <td>${i}</td>
            <td>${arrdata[i].title}</td>
            <td>${arrdata[i].price}</td>
            <td>${arrdata[i].taxes}</td>
            <td>${arrdata[i].ads}</td>
            <td>${arrdata[i].discount}</td>
            <td>${arrdata[i].total}</td>
            <td>${arrdata[i].count}</td>
            <td>${arrdata[i].category}</td>
            <td><button id="delet" onclick = "DeletData ( ${i} )" >delet</button></td>
            <td><button id="uppdate" onclick="UppdateData(${i})" >uppdate</button></td>
            </tr>
            
            `;
      }
    }
  }
  tbody = document.getElementById("tbody");
  tbody.innerHTML = table;
}
