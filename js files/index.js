
// Variables

let openCloseIcon = document.querySelector('.openClose-icon')
let rowData =document.getElementById('rowData')
let search = document.getElementById('search')
let categories = document.getElementById('categories')
let area = document.getElementById('area')
let ingredients = document.getElementById('ingredients')
let contact = document.getElementById('contact')
let searchInputs = document.getElementById('searchInputs')


document.addEventListener('DOMContentLoaded' , () =>{
    $('.loading').fadeOut(500)
    $('.loading2').hide()
    
})
searchByLetter('a');

// Side Bar

function openNav() {
    $('.sidebar-menu').animate({left: 0}, 500)
    $('.openClose-icon').removeClass('fa-align-justify')
    $('.openClose-icon').addClass('fa-x')
    document.querySelector('.sidebar-menu').classList.add('nav-slide')
}
function closeNav() {
    $('.sidebar-menu').animate({left:'-261px'} , 500)
    $('.openClose-icon').addClass('fa-align-justify')
    $('.openClose-icon').removeClass('fa-x')
    document.querySelector('.sidebar-menu').classList.remove('nav-slide')
}

openCloseIcon.addEventListener('click' , function(){
    if($('.sidebar-menu').hasClass('nav-slide')){
        closeNav()
    }
    else{
        openNav()
    }
})

// End Of Side Bar

// Data Display

function displayMeal(arr){
    let box="";
    for(let i=0; i<arr.length; i++){
        box +=`
                <div class="col-sm-12 col-md-6 col-lg-3" >
                    <div onclick="getMealInfo(${arr[i].idMeal})" class="meal">
                        <img src="${arr[i].strMealThumb}" alt="${arr[i].strMeal}.">
                        <div class="meal-name">
                            <h2>${arr[i].strMeal}</h2>
                        </div>
                    </div>
                </div>
        `
    }
    rowData.innerHTML=box;
}

// End Of Display Data

// Search

function displaySearch(){
    rowData.innerHTML = ""
    let box = "";
    box +=`
        <div class="col-md-6">
            <div class="input">
            <div class="form-floating mb-3">
                <input onkeyup="searchByName(this.value)" type="text" class="form-control bg-transparent text-white" id="floatingInput" placeholder="">
                <label class="text-white" for="floatingInput">Search By Name</label>
            </div>
            </div>
        </div>
        <div class="col-md-6">
            <div class="input">
            <div class="form-floating mb-3">
                <input onkeyup="searchByLetter(this.value)" type="text" class="form-control bg-transparent text-white" id="floatingInput" placeholder="">
                <label class="text-white" for="floatingInput">Search By First Letter</label>
            </div>
            </div>
        </div>
    `
    searchInputs.innerHTML = box;
}

async function searchByName(name){

    rowData.innerHTML = ""
    $('.loading2').fadeIn(500)

    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`)
    response= await response.json()

    if(response.meals){
        displayMeal(response.meals)
    }
    else{
        displayMeal([])
    }
    $('.loading2').fadeOut(500)
}



async function searchByLetter(letter) {

    rowData.innerHTML = ""
    
    $('.loading2').fadeIn(500)

    if(letter == ""){
        letter = 'a'
    }
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`)
    response= await response.json()
    
    if(response.meals){
        displayMeal(response.meals)
    }
    else{
        displayMeal([])
    }
    $('.loading2').fadeOut(500)

}
search.addEventListener('click' , function(){
    displaySearch()
    closeNav()
})

// End Of Search

// Categories

async function getCategories(){

    searchInputs.innerHTML = "";
    rowData.innerHTML = ""
    $('.loading2').fadeIn(500)

    let response = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
    response = await response.json()
    displayCategories(response.categories)
    $('.loading2').fadeOut(500)
}

function displayCategories(arr){
    let box ="";
    for(let i =0; i<arr.length; i++){
        box +=`
        <div class="col-sm-12 col-md-6 col-lg-3">
            <div onclick="getCategoriesMeals('${arr[i].strCategory}')" class="mealCategory ">
                <img src="${arr[i].strCategoryThumb}" alt="${arr[i].strCategory}">
                <div class="mealCategoriesInfo">
                    <h2 class="text-capitalize">${arr[i].strCategory}</h2>
                    <p>${arr[i].strCategoryDescription.split(" ").slice(0,20).join(" ")}</p>
                </div>
            </div>
        </div>
        `
    }
    rowData.innerHTML=box;
}

async function getCategoriesMeals(category){

    searchInputs.innerHTML = "";
    rowData.innerHTML = ""
    $('.loading2').fadeIn(500)

    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
    response = await response.json()
    displayMeal(response.meals.slice(0,20))
    $('.loading2').fadeOut(500)
}

categories.addEventListener('click' , function(){
    getCategories()
    closeNav()
})

// End Of Categories

// Area

async function getArea(){
    searchInputs.innerHTML = "";
    rowData.innerHTML = ""
    $('.loading2').fadeIn(500)

    let response = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list')
    response = await response.json()

    displayArea(response.meals)
    $('.loading2').fadeOut(500)
}

function displayArea(arr){
    let box='';
    for(let i =0; i<arr.length; i++){
        box+=`
                <div class="col-sm-12 col-md-6 col-lg-3">
                    <div onclick="getAreaMeals('${arr[i].strArea}')" class="mealArea">
                        <i class="fa-solid fa-house-laptop"></i>
                        <h3 class="text-capitalize">${arr[i].strArea}</h3>
                    </div>
                </div>
        `
    }
    rowData.innerHTML = box;
}
async function getAreaMeals(area){

    searchInputs.innerHTML = "";
    rowData.innerHTML = ""
    $('.loading2').fadeIn(500)

    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`)
    response = await response.json()

    displayMeal(response.meals.slice(0,20))
    $('.loading2').fadeOut(500)
}

area.addEventListener('click' , function(){
    getArea()
    closeNav()
})

// End Of Area

// Ingredients

async function getIngredients(){

    searchInputs.innerHTML = "";
    rowData.innerHTML = ""
    $('.loading2').fadeIn(500)

    let response = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list')
    response = await response.json()

    displayIngredients(response.meals.slice(0,20))
    $('.loading2').fadeOut(500)
}

function displayIngredients(arr){
    let box ="";
    for(let i =0; i<arr.length; i++){
        box+=`
                <div class="col-sm-12 col-md-6 col-lg-3">
                    <div onclick="getIngredientsMeals('${arr[i].strIngredient}')" class="mealIngredients text-center">
                        <i class="fa-solid fa-drumstick-bite"></i>
                        <h3 class="text-capitalize">${arr[i].strIngredient}</h3>
                        <p>${arr[i].strDescription.split(" ").slice(0,20).join(" ")}</p>
                    </div>
                </div>
        `
    }
    rowData.innerHTML = box;
}

async function getIngredientsMeals(ingredient){

    searchInputs.innerHTML = "";
    rowData.innerHTML = ""
    $('.loading2').fadeOut(500)

    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`)
    response = await response.json()
    
    displayMeal(response.meals.slice(0,20))
    $('.loading2').fadeOut(500)
}

ingredients.addEventListener('click' , function(){
    getIngredients()
    closeNav()
})

// End Of Ingredients

// Meal Info

async function getMealInfo(id) {

    searchInputs.innerHTML = "";
    lastPage = rowData.innerHTML;
    rowData.innerHTML = ""
    $('.loading2').fadeIn(500)

    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
    response = await response.json()

    displayMealInfo(response.meals[0])
    $('.loading2').fadeOut(500)

}

let lastPage = "";

function displayMealInfo(meal){

    searchInputs.innerHTML = "";
    let box2 = "";
    for(let i=1; i<=20; i++){
        if(meal[`strIngredient${i}`]){
            box2+=`<li>${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}</li>`
        }
    }

    let tags = meal.strTags? meal.strTags.split(','): []

    let box3 = "";
    for(let i=0; i<tags.length; i++){
        box3+= `
            <li>${tags[i]}</li>
        `
    }


    let box =`
    <div class="col-sm-12 col-lg-4">
                    <div class="meal-card">
                    <div class="meal-img ">
                        <img class="w-100 rounded-3" src="${meal.strMealThumb}" alt="${meal.strMeal}">
                    </div>
                    <h3 class="text-capitalize text-white mt-3 fa-2x">${meal.strMeal}</h3>
                    </div>
                </div>
                <div class="col-sm-12 col-lg-8">
                    <div class="meal-caption">
                    <div class="meal-title d-flex justify-content-between">
                        <h2 class="text-white">Instructions</h2>
                        <i  onclick="rowData.innerHTML=lastPage" id="closeBtn" class="text-danger fa-2x fa-regular fa-circle-xmark"></i>
                    </div>
                    <p class="text-white mt-2">${meal.strInstructions}</p>
                    <h3 class="fa-bold text-white">Area: <span class="text-capitalize"> ${meal.strArea}</span></h3>
                    <h3 class="fa-bold text-white">Category: <span class="text-capitalize"> ${meal.strCategory}</span></h3>
                    <h3 class="fa-bold text-white">Recipes: </h3>
                    <ul class="d-flex flex-wrap ">
                        ${box2}
                    </ul>
                    <h3 class="fa-bold text-white">Tags:</h3>
                    <ul class="d-flex flex-wrap ">
                        ${box3}
                    </ul>
                    <a target="_blank" class="btn btn-success mt-3" href="${meal.strSource}">Source</a>
                    <a target="_blank" class="btn btn-danger mt-3" href="${meal.strYoutube}">Youtube</a>
                    </div>
                </div>
    `
    rowData.innerHTML = box;

}

// End Of Meal Info

// Contact

function displayContacts(){
    searchInputs.innerHTML = "";
    rowData.innerHTML = `
                <div class="contact min-vh-100 d-flex justify-content-center align-items-center">
                <div class="container w-75">
                    <div class="row ">
                        <div class="col-md-6">
                            <div class="form-floating mb-3">
                                <input type="text" class="form-control" id="nameInput" placeholder="">
                                <label for="floatingInput">Enter Your Name</label>
                                <p id="nameMsg" class="text-center text-danger mt-2 d-none">Special characters and numbers not allowed</p>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-floating mb-3">
                                <input type="email" class="form-control" id="emailInput" placeholder="">
                                <label for="emailInput">Enter Your Email</label>
                                <p id="emailMsg" class="text-center text-danger mt-2 d-none">Email not valid *exemple@yyy.zzz</p>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-floating mb-3">
                                <input type="text" class="form-control" id="phoneInput" placeholder="">
                                <label for="phoneInput">Enter Your Phone</label>
                                <p id="phoneMsg" class="text-center text-danger mt-2 d-none">Enter valid Phone Number</p>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-floating mb-3">
                                <input type="number" class="form-control" id="ageInput" placeholder="">
                                <label for="ageInput">Enter Your Age</label>
                                <p id="ageMsg" class="text-center text-danger mt-2 d-none">Enter valid age</p>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-floating mb-3">
                                <input type="password" class="form-control" id="passwordInput" placeholder="">
                                <label for="passwordInput">Enter Your Password</label>
                                <p id="passwordMsg" class="text-center text-danger mt-2 d-none">Enter valid password *Minimum eight characters, at least one letter and one number:*</p>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-floating mb-3">
                                <input type="password" class="form-control" id="repasswordInput" placeholder="">
                                <label for="repasswordInput">Repassword</label>
                                <p id="repasswordMsg" class="text-center text-danger mt-2 d-none">Password is not correct</p>
                            </div>
                        </div>
                    </div>
                    <div class="d-flex justify-content-center align-items-center">
                        <button disabled id="submitBtn" class="btn btn-danger">Submit</button>
                    </div>
                </div>
                </div>
    `
    let nameInput = document.getElementById('nameInput')
    let emailInput = document.getElementById('emailInput')
    let phoneInput = document.getElementById('phoneInput')
    let ageInput = document.getElementById('ageInput')
    let passwordInput = document.getElementById('passwordInput')
    let repasswordInput = document.getElementById('repasswordInput')

    let nameMsg = document.getElementById('nameMsg')
    let emailMsg = document.getElementById('emailMsg')
    let phoneMsg = document.getElementById('phoneMsg')
    let ageMsg = document.getElementById('ageMsg')
    let passwordMsg = document.getElementById('passwordMsg')
    let repasswordMsg = document.getElementById('repasswordMsg')

    nameInput.addEventListener('input', () => { validationName(); updateSubmitButton(); });
    emailInput.addEventListener('input', () => { validationEmail(); updateSubmitButton(); });
    phoneInput.addEventListener('input', () => { validationPhone(); updateSubmitButton(); });
    ageInput.addEventListener('input', () => { validationAge(); updateSubmitButton(); });
    passwordInput.addEventListener('input', () => { validationPassword(); updateSubmitButton(); });
    repasswordInput.addEventListener('input', () => { validationRepassword(); updateSubmitButton(); });
}

function validationName(){
    let regex = /^[A-Za-z]+$/;
    let text = nameInput.value;
    if(regex.test(text)){
        nameMsg.classList.add('d-none')
        return true;
    }
    else{
        nameMsg.classList.remove('d-none')
        return false;
    }
}
function validationEmail(){
    let regex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    let text = emailInput.value;
    if(text === "") {
        emailMsg.classList.add('d-none'); 
        return false;
    }
    if(regex.test(text)){
        emailMsg.classList.add('d-none')
        return true;
    }
    else{
        emailMsg.classList.remove('d-none')
        return false;
    }
}
function validationPhone(){
    let regex = /^01[0125][0-9]{8}$/;
    let text = phoneInput.value;
    if(regex.test(text)){
        phoneMsg.classList.add('d-none')
        return true;
    }
    else{
        phoneMsg.classList.remove('d-none')
        return false;
    }
}
function validationAge(){
    let regex = /^(?:[6-9]|[1-9][0-9])$/;
    let text = ageInput.value;
    if(regex.test(text)){
        ageMsg.classList.add('d-none')
        return true;
    }
    else{
        ageMsg.classList.remove('d-none')
        return false;
    }
}
function validationPassword(){
    let regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    let text = passwordInput.value;
    if(regex.test(text)){
        passwordMsg.classList.add('d-none')
        return true;
    }
    else{
        passwordMsg.classList.remove('d-none')
        return false;
    }
}
function validationRepassword(){
    let password = passwordInput.value
    let repassword = repasswordInput.value
    if( repassword == password && password !=="" ){
        repasswordMsg.classList.add('d-none')
        return true;
    }
    else{
        repasswordMsg.classList.remove('d-none')
        return false;
    }
}

contact.addEventListener('click' , function(){
    displayContacts()
    closeNav()
})

function updateSubmitButton(){

    let btn = document.getElementById("submitBtn")
    if( validationName() && validationEmail() && validationAge() && validationPassword() && validationPhone() && validationRepassword()){
        btn.removeAttribute('disabled')
    }
    else{
        btn.setAttribute('disabled' , true)
    }
}


// End Of Contact