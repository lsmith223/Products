// fetch products and display them in a list

const ApiProducts = "https://dummyjson.com/products";
const UlEl = document.querySelector("#productList");
const searchInputEl = document.querySelector("#searchBox");
const allProductDetailsEl = document.querySelector("#allProductDetails");

//fetch products 
async function getProducts(){
    try{
    const res = await fetch(ApiProducts);
    const data = await res.json();
    return data  


    } catch(error) {
        console.error(error);
    }
}

// display all products title, description, and price in a list, chain a filter method to allow search for products by title
async function displayProducts() {
    let query = searchInputEl.value;
    const response = await getProducts();
    //array is nested, so we need to change it to an array .products
    const products = response.products;

    let populateList = products.filter((searchResults) => {
        if (query === "") {return searchResults}
        else if (searchResults.title.toLowerCase().includes(query.toLowerCase())) {return searchResults}
    }).map((product) => {
        console.log(product);
        const { title, description, price } = product;

        return `
        <li class="product" data-id="${product.id}">
            <h3>${title}</h3>
            <p>${description}</p>
            <strong>${price}</strong>
        </li>
        <hr>
        `
    });

    //this adds the actual HTML to the page
    UlEl.innerHTML = populateList.join('');
    displayProductDetailsOnClick();
}

displayProducts();

//eventlistener is used so the results are updated every time the website detects input, w/o it the page wouldn't change until it refreshes 
searchInputEl.addEventListener("input", () => {
    displayProducts();
});

function displayProductDetailsOnClick() {
    // const allProducts = document.querySelectorAll(".product");
    //allProducts.forEach(product => {
        // product.addEventListener("click", async () => {
            UlEl.addEventListener("click", async (event) => {
                const product = event.target.closest(".product");
                if (!product) return;
                if (product.querySelector(".productDetails")) return;

                const productId = product.dataset.id
                try { 
                    const res = await fetch(`https://dummyjson.com/products/${productId}`);
                    const productDetails = await res.json();

                    product.insertAdjacentHTML("beforeend", `
                    <div class="productDetails">
                    <hr>
                    <img src="${productDetails.images[0]}" alt="${productDetails.title}" style="width: 25%; height: 25%; float: right;">
                    <p> Brand: ${productDetails.brand}</p>
                    <p> Sku: ${productDetails.sku}</p>
                    <p> Weight: ${productDetails.weight} lb</p>
                    <p> Dimensions: ${productDetails.dimensions.width} x ${productDetails.dimensions.height} x ${productDetails.dimensions.depth}</p>
                    <p> In Stock: ${productDetails.stock}</p>
                    <p> Warranty: ${productDetails.warrantyInformation}</p>
                    <p> Shipping: ${productDetails.shippingInformation}</p>
                    <p> Rating: ${productDetails.rating} / 5 </p>

                    <button onclick="event.stopPropagation(); this.parentElement.remove()">Close</button>
                    </div>
                    `);
                } catch (error){
                    console.error(error);
                }
            });
}


