let total=0;
//here we created an empty array and inside this array we will be added what ever product user cliks
let cartItems=[];

//this event works only when he user clicks the count counter
let cartcounter=document.querySelector("#cart_counter");
const cartDom=document.querySelector(".cart_items");
cartcounter.addEventListener("click", ()=>{
cartDom.classList.toggle("active");
})
// to access all btns we used foreach loop
const Add_toCart_btn=document.querySelectorAll(".btn_add_to_cart");
Add_toCart_btn.forEach(btn =>{
    btn.addEventListener("click", ()=>{
        let parentElement=btn.parentElement;
        const product={
            id:parentElement.querySelector("#product_id").value,
            name:parentElement.querySelector(".product_name").innerText,
            image:parentElement.querySelector("#image").getAttribute("src"),
            price:parentElement.querySelector(".product_price").innerText.replace("$",""),
            quantity:1
        }
        //this variable cheks whether the item has been added before or ???
       let IsinCart=cartItems.filter(items=>items.id==product.id);
       if(IsinCart==false){
        add_item_to_Dom(product);

       }else{
        alert("product Is already in the cart");
       }
       cartItems.push(product);
       calculatetotal();


    })

})

//this fuction adds items to the cart// and the product we passed here comes from The object we created
function add_item_to_Dom(product){

    cartDom.insertAdjacentHTML("afterbegin", `
        <div class="cart_item">
                <input type="hidden" name="" id="product_id"value="${product.id}">
                <img src="${product.image}"  alt="..." id="product_">
                <h4 class="product_name" style="font-size:12px ;">p${product.name}</h4>
                <a href="" class="btn_small" action="decrease" >&minus;</a>
                <h4 class="product_quantity">${product.quantity}</h4>
                <a href="" class="btn_small" action="increase" >&plus;</a>
                <span class="product_price">${product.price}</span>
                <a href="" class="btn_small btn_remove" action="remove" >&times;</a>
            
        </div>
    
    `)
}
    
const total_counter=document.querySelector("#total_counter");
const total_Amount=document.querySelector(".total_Amount");

function calculatetotal(){
   
    cartItems.forEach(item => {
        total +=item.quantity * item.price;
    });
    
    total_counter.innerText=cartItems.length;
    total_Amount.innerText=total;
   

}