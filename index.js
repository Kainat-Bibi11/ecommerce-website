
 const products = [
    {
        "id": 1,
        "name": "Maybelline Mascara",
        "category": "Makeup",
         "brand": "Maybelline",
         "price": 1000 ,
         "stock": 50,
          "image": "./images/mascara.png",
         "description": "Volumizing mascara for longer lashes, long lasting result for eyes. "
        
 },
   
    
    {
        "id": 2,
        "name": "Nivea Face Cream",
        "category": "Skincare",
         "brand": "Nivea",
         "price": 800,
         "stock": 20,
          "image": "./images/nivea.png",
         "description": "Moisturizing face cream for all skin types"
        
 },
    {
        "id": 3,
        "name": "Oxford Notebook",
        "category": "School Supplies",
         "brand": "Oxford",
         "price": 300 ,
         "stock": 10,
          "image": "./images/notebook.png",
         "description": "High Quality notebook for notes and studies"
        
 },
 {
    "id": 4,
    "name": "Men's Formal Shirt",
    "category": "Men's Clothing",
     "brand": "Levi's",
     "price": 2500,
     "stock": 20,
      "image": "./images/shirt.png",
     "description": "Timeless style mees comfort in Levi's shirts, crafted with premium denium and meticulous attention to detail. "
    
},
    {
        "id": 5,
        "name": "Apple iPhone 14 Pro",
        "category": "Mobile Phones",
         "brand": "Apple",
         "price": 200000,
         "stock": 5,
          "image": "./images/iphone.png",
         "description": "6.1 inches Super Retina XDR display, 16GB RAM, 256GB storage"
        
 },
    {
        "id": 6,
        "name": "Kid's Party Wear",
        "category": "Kid's Clothing",
         "brand": "Gucci",
         "price": 5000,
         "stock": 25,
          "image": "./images/kids.png",
         "description": "Experience luxury for the little ones with Gucci Kids Party Wear, featuring exquisite designs and premium fabrics."
        
 },
 {
    "id": 7,
    "name": "Unstiched Lawn Suit",
    "category": "Women's Clothing",
     "brand": "Gul Ahmed",
     "price": 3000,
     "stock": 10,
      "image": "./images/women.png",
     "description": "High quality lawn fabric for summer"
    
},
{
    "id": 8,
    "name": "Nike Air Max",
    "category": "Sneakers",
     "brand": "Nike",
     "price": 7999,
     "stock": 10,
      "image": "./images/sneakers.jpg",
     "description": "Unleash your potential with Nike Air Max, Design for runners, loved by all.Experience comfort with Nike."
    
},

    {
        "id": 9,
        "name": "Men's Leather Jacket",
        "category": "Men's Clothing",
         "brand": "Hugo Boss",
         "price": 12000,
         "stock": 5,
          "image": "./images/leather.png",
         "description": "Stylish leather jacket for men"
        
 }
]

// call the function to display all the products 
const productContainer = document.querySelector("#productContainer");
const productTemplate = document.querySelector("#productTemplate");


  const showProductContainer = (products) => {

    if(!products){
        return false;
    }
    products.forEach((curProd)=>{
        const {brand,category,description,id,image,name,price,stock} = curProd;  
        
        const  productClone = document.importNode(productTemplate.content, true); 

        
        productClone.querySelector('.category').textContent= category;
        productClone.querySelector('.productName').textContent= name;
        productClone.querySelector('.productImage').src = image;
        productClone.querySelector('.productImage').alt = name;
        productClone.querySelector('.productStock').textContent = stock;
        productClone.querySelector('.productDescription').textContent = description;
        productClone.querySelector('.productPrice').textContent  = `${price} PKR`;
            // for button inc and dec 
        productClone.querySelector('#cardValue').setAttribute('id' ,`card${id}`);


      const homeQuantityToggle = (event, id, stock) => {
            const currentCardElement = document.querySelector(`#card${id}`);
            // console.log(currentCardElement)
            const productQuantity = currentCardElement.querySelector('.productQuantity');
            // console.log(productQuantity)
            let quantity = parseInt(productQuantity.getAttribute('data-quantity')) || 1;

            if(event.target.className === "cartIncrement"){
                if(quantity < stock){
                    quantity += 1;
                }
                else if(quantity=== stock){
                    quantity === stock;
                }
             }
             if(event.target.className === "cartDecrement"){
                if(quantity > 1){
                    quantity -= 1;
                }
             }

             productQuantity.innerText = quantity;
             productQuantity.setAttribute('data-quantity' , quantity);
             return quantity;
        };

        productClone.querySelector('.stockElement').addEventListener('click', (event) => {
         homeQuantityToggle(event, id, stock);
        })

        // now add to card button functionality

          function showToast(operation, id) {
            const toast = document.createElement("div");
            toast.classList.add("toast");
          
            // Set the text content of the toast based on the operation
            if (operation === "add") {
              toast.textContent = `Product with ID ${id} has been added.`;
            } else {
              toast.textContent = `Product with ID ${id} has been deleted.`;
            }
          
            document.body.appendChild(toast);
          
            // Automatically remove the toast after a few seconds
            setTimeout(() => {
              toast.remove();
            }, 2000);
          }

        const getCartProductFromLS = () => {
            let cartProducts = localStorage.getItem("cartProductLS");
            if (!cartProducts) {
              return [];
            }
            cartProducts = JSON.parse(cartProducts);
          
            //update the cart button value
            updateCartValue(cartProducts);
          
            return cartProducts;
          };
          

          
 
          const addToCart = (event, id, stock) => {
            let arrLocalStorageProduct = getCartProductFromLS();
        
            const currentProdElem = document.querySelector(`#card${id}`);
            let quantity = currentProdElem.querySelector(".productQuantity").innerText;
            let price = currentProdElem.querySelector(".productPrice").innerText;
            //   console.log(quantity, price);
            price = price.replace("PKR", "");
            getCartProductFromLS();
          
            let existingProd = arrLocalStorageProduct.find(
              (curProd) => curProd.id === id
            );
          
            console.log(existingProd);
          
            if (existingProd && quantity > 1) {
              quantity = Number(existingProd.quantity) + Number(quantity);
              price = Number(price * quantity);
              let updatedCart = { id, quantity, price };
          
              updatedCart = arrLocalStorageProduct.map((curProd) => {
                return curProd.id === id ? updatedCart : curProd;
              });
              console.log(updatedCart);
          
              localStorage.setItem("cartProductLS", JSON.stringify(updatedCart));
              //show toast when product added to the cart

              
              showToast("add", id);
            }
          
            if (existingProd) {
              // alert(" duplicate hai");
              return false;
            }
          
            price = Number(price * quantity);
            quantity = Number(quantity);
          
            arrLocalStorageProduct.push({ id, quantity, price });
            localStorage.setItem("cartProductLS", JSON.stringify(arrLocalStorageProduct));
          
            //update the cart button value
            updateCartValue(arrLocalStorageProduct);
          
            //show toast when product added to the cart
            showToast("add", id);
          };

          const cartValue = document.querySelector("#cartValue");

           const updateCartValue = (cartProducts) => {
        return (cartValue.innerHTML = ` <i class="fa-solid fa-cart-shopping"> ${cartProducts.length} </i>`);
};

        //  step 1 
        productClone.querySelector('.add-to-cart-button').addEventListener('click', (event) =>{
            addToCart(event, id, stock);
        });
        productContainer.append(productClone);
     });

    
     
  };
 
 
  showProductContainer(products); 



