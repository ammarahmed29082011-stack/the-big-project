var productNameInput = document.getElementById('productName')
var productPriceInput = document.getElementById('productPrice')
var productCategoryInput = document.getElementById('productCategory')
var productDescriptionInput = document.getElementById('productDescription')
var searchProductInput = document.getElementById("searchInput")
var updateBtn=document.getElementById("updateBtn")
var addBtn=document.getElementById("addBtn")
var productContainer = [];
var indexUpdate = 0;



if(localStorage.getItem("products")!=null){
    productContainer=JSON.parse(localStorage.getItem("products"))
    displayData()
}


function addProduct(){
    if(regexName()==true&&regexPrice()==true&&regexCat()==true&&regexDes()==true){
   var product={
    name:productNameInput.value,
    price:productPriceInput.value,
    category:productCategoryInput.value, 
    desc:productDescriptionInput.value
   }
   productContainer.push(product)
   localStorage.setItem("products",JSON.stringify(productContainer))
displayData()
clearForm()
    }else{
        alert("enter valid data")
    }
}


function displayData(){
    var cartona=``
    for(var i=0 ; i<productContainer.length;i++){
        cartona+=`    <tr>
                        <td>${productContainer[i].name}</td>
                        <td>${productContainer[i].price}</td>
                        <td>${productContainer[i].category}</td>
                        <td>${productContainer[i].desc}</td>
                        <td class="d-flex gap-2">
                            <button class="btn btn-outline-warning btn-sm" onclick="setData(${i})">Update</button>
                            <button class="btn btn-outline-danger btn-sm" onclick="deleteData(${i})">Delete</button>
                        </td>
                     </tr>
                    `
    }
    document.getElementById('tableData').innerHTML=cartona;
}


function deleteData(elementNumber){
    productContainer.splice(elementNumber,1)
    localStorage.setItem("products",JSON.stringify(productContainer))
    displayData()
}


function searchProduct(){

    var term = searchProductInput.value
    var cartona=``
    for(var i=0 ; i<productContainer.length;i++){
        if (productContainer[i].name.toLowerCase().includes(term.toLowerCase())){
        cartona+=`    <tr>
                        <td>${productContainer[i].name}</td>
                        <td>${productContainer[i].price}</td>
                        <td>${productContainer[i].category}</td>
                        <td>${productContainer[i].desc}</td>
                        <td class="d-flex gap-2">
                            <button class="btn btn-outline-warning btn-sm">Update</button>
                            <button class="btn btn-outline-danger btn-sm" onclick="deleteData(${i})">Delete</button>
                        </td>
                     </tr>
                    `
    }
}
    document.getElementById('tableData').innerHTML=cartona;
}


function setData(index){
    indexUpdate = index ;
    var currentProduct = productContainer[index]

    productNameInput.value=currentProduct.name;
    productPriceInput.value=currentProduct.price;
    productCategoryInput.value=currentProduct.category;
    productDescriptionInput.value=currentProduct.desc;

    updateBtn.classList.remove("d-none");
    addBtn.classList.add("d-none");
}


function updateProduct() {
    if(regexName()==true&&regexPrice()==true&&regexCat()==true&&regexDes()==true){
    var product={
    name:productNameInput.value,
    price:productPriceInput.value,
    category:productCategoryInput.value,
    desc:productDescriptionInput.value
   }
   productContainer.splice(indexUpdate,1,product);
   localStorage.setItem("products",JSON.stringify(productContainer));
   displayData()
   updateBtn.classList.add("d-none");
   addBtn.classList.remove("d-none");
   clearForm()
    }else{
        alert("enter a valid data")
    }
}    


function clearForm(){
    productNameInput.value="";
    productPriceInput.value="";
    productCategoryInput.value="";
    productDescriptionInput.value="";
}


function regexName(){
    var messageName = document.getElementById("messageName")
    var regexName = /^[A-z][a-z]{2,8}$/
    var text = productNameInput.value;
    if(regexName.test(text)==true){
        productNameInput.classList.add("is-valid")
        productNameInput.classList.remove("is-invalid")
        messageName.classList.add("d-none");
        return true;
    }else{
        productNameInput.classList.add("is-invalid")
        productNameInput.classList.remove("is-valid")
        messageName.classList.remove("d-none");
        return false; 
    }
}



function regexPrice(){
    var messagePrice = document.getElementById("messagePrice")
    var regexPrice = /^[1-9][\d+]+$/
    var text = productPriceInput.value;
    if(regexPrice.test(text)==true){
        productPriceInput.classList.add("is-valid")
        productPriceInput.classList.remove("is-invalid")
        messagePrice.classList.add("d-none");
        return true;
    }else{
        productPriceInput.classList.add("is-invalid")
        productPriceInput.classList.remove("is-valid")
        messagePrice.classList.remove("d-none");
        return false; 
    }
}


function regexCat(){
    var messageCat = document.getElementById("messageCat")
    var regexCat = /^[A-Z][A-Za-z0-9 ]*$/
    var text = productCategoryInput.value;
    if(regexCat.test(text)==true){
        productCategoryInput.classList.add("is-valid")
        productCategoryInput.classList.remove("is-invalid")
        messageCat.classList.add("d-none");
        return true;
    }else{
        productCategoryInput.classList.add("is-invalid")
        productCategoryInput.classList.remove("is-valid")
        messageCat.classList.remove("d-none");
        return false; 
    }
}


function regexDes(){
    var messageDes = document.getElementById("messageDes")
    var regexDes = /^[A-Z][A-Za-z0-9 ]*$/
    var text = productDescriptionInput.value;
    if(regexDes.test(text)==true){
        productDescriptionInput.classList.add("is-valid")
        productDescriptionInput.classList.remove("is-invalid")
        messageDes.classList.add("d-none");
        return true;
    }else{
        productDescriptionInput.classList.add("is-invalid")
        productDescriptionInput.classList.remove("is-valid")
        messageDes.classList.remove("d-none");
        return false; 
    }
}