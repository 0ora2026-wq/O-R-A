import {
  auth,
  db,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  onAuthStateChanged,
  signOut
} from "./firebase.js";

import { uploadImage } from "./storage.js";

const name = document.getElementById("name");
const price = document.getElementById("price");
const description = document.getElementById("description");
const category = document.getElementById("category");
const image = document.getElementById("image");

const addBtn = document.getElementById("addProduct");
const productsList = document.getElementById("productsList");

onAuthStateChanged(auth, (user) => {
    if (!user) {
        location.href = "login.html";
    } else {
        loadProducts();
    }
});

document.getElementById("logoutBtn").onclick = async () => {
    await signOut(auth);
    location.href = "login.html";
};

addBtn.onclick = async () => {

    if (
        !name.value ||
        !price.value ||
        !description.value ||
        !image.files[0]
    ) {
        alert("املأ جميع البيانات");
        return;
    }

    addBtn.innerText = "جاري رفع الصورة...";

    const imageUrl = await uploadImage(image.files[0]);

    await addDoc(collection(db, "products"), {
        name: name.value,
        price: Number(price.value),
        description: description.value,
        category: category.value,
        image: imageUrl
    });

    alert("تمت إضافة المنتج بنجاح");

    name.value = "";
    price.value = "";
    description.value = "";
    image.value = "";

    addBtn.innerText = "إضافة المنتج";

    loadProducts();
};

async function loadProducts() {

    productsList.innerHTML = "";

    const snapshot = await getDocs(collection(db, "products"));

    snapshot.forEach((item) => {

        const p = item.data();

        let cat = "";

        switch (p.category) {
            case "watch":
                cat = "⌚ ساعة";
                break;
            case "wallet":
                cat = "👛 محفظة";
                break;
            case "perfume":
                cat = "🌹 برفيوم";
                break;
            case "offer":
                cat = "🔥 عرض";
                break;
        }

        productsList.innerHTML += `
<tr>

<td>
<img src="${p.image}">
</td>

<td>${p.name}</td>

<td>${p.price} جنيه</td>

<td>${cat}</td>

<td>

<button class="delete-btn"
onclick="deleteProduct('${item.id}')">

حذف

</button>

</td>

</tr>
`;
    });
}

window.deleteProduct = async function(id){

    if(confirm("هل تريد حذف هذا المنتج؟")){

        await deleteDoc(doc(db,"products",id));

        loadProducts();

    }

}