import {
    db,
    collection,
    getDocs
} from "./firebase.js";

const products = document.getElementById("products");

async function loadProducts() {

    if (!products) return;

    products.innerHTML = "";

    const page = location.pathname.split("/").pop();

    let currentCategory = "";

    switch (page) {
        case "watches.html":
            currentCategory = "watch";
            break;

        case "wallets.html":
            currentCategory = "wallet";
            break;

        case "perfumes.html":
            currentCategory = "perfume";
            break;

        case "offers.html":
            currentCategory = "offer";
            break;
    }

    const snapshot = await getDocs(collection(db, "products"));

    snapshot.forEach(doc => {

        const product = doc.data();

        if (product.category !== currentCategory) return;

        products.innerHTML += `

<div class="product-card">

<img src="${product.image}" alt="${product.name}">

<div class="product-info">

<h3>${product.name}</h3>

<p>${product.description}</p>

<div class="price">

${product.price} جنيه

</div>

<button class="buy-btn"
onclick="order('${product.name}')">

اطلب الآن

</button>

</div>

</div>

`;

    });

}

window.order = function(name){

const text = encodeURIComponent(
`السلام عليكم، أريد الاستفسار عن المنتج:

${name}

من متجر ORA`
);

const first = confirm(
"اضغط موافق للتواصل مع الرقم الأول\nواضغط إلغاء للتواصل مع الرقم الثاني"
);

if(first){

window.open(
`https://wa.me/201011379485?text=${text}`
);

}else{

window.open(
`https://wa.me/201096303634?text=${text}`
);

}

}

loadProducts();
window.searchProducts = function(){

const input = document
.getElementById("searchInput")
.value
.toLowerCase();

const cards = document.querySelectorAll(".product-card");

cards.forEach(card=>{

const name = card.querySelector("h3")
.innerText
.toLowerCase();

if(name.includes(input)){

card.style.display="block";

}else{

card.style.display="none";

}

});

}
const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");

document.addEventListener("click",(e)=>{

    if(e.target.tagName==="IMG" &&
       e.target.closest(".product-card")){

        modal.style.display="flex";
        modalImage.src=e.target.src;

    }

    if(e.target.id==="imageModal" ||
       e.target.id==="modalImage"){

        modal.style.display="none";

    }

});