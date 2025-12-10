var contactNameInput = document.getElementById("fullName");
var contactNumberInput = document.getElementById("phoneNumber");
var contactEmailInput = document.getElementById("emailAddress");
var contactAddressInput = document.getElementById("Address");
var contactGroupInput = document.getElementById("Group");
var contactNotesInput = document.getElementById("Notes");
var contactImageInput = document.getElementById("change-photo");
var contactFavInput = document.getElementById("fav");
var contactEmargInput = document.getElementById("emarg");

var contactList=[]
var favList=[]
var emargList=[]

    // to get the data that store in local storage
    if(localStorage.getItem('userContaineer')!=null)
    {
       contactList= JSON.parse(localStorage.getItem('userContaineer'))

        favContact() // to separate fav contact from contact list
        displayfavContact() //to show fav contact

        emargContact() // to separate emarg contact from contact list
        displayemargContact() //to show emarg contact

        displayContact()

    }




function addContact(){
    // 1-declare object
    var userContact ={
        userName:contactNameInput.value ,
        userNumber:contactNumberInput.value ,
        userEmail:contactEmailInput.value ,
        userAddress:contactAddressInput.value ,
        userGroup:contactGroupInput.value ,
        userNotes:contactNotesInput.value ,
        userImage:contactImageInput.value ,
        userFav:contactFavInput.checked ,
        userEmarg:contactEmargInput.checked ,
    }

    // 2- push in array 
        contactList.push(userContact)

    // 3- store in local storage
        localStorage.setItem('userContaineer',JSON.stringify(contactList))

    // 4- clear form input value (for user)
        clearValues()

    // 5- display card
        displayContact()



    // add fav contact
        favContact()
        displayfavContact()
    // add emarg contact
        emargContact()
        displayemargContact()



}


function clearValues(){
    contactNameInput.value = '',
    contactNumberInput.value = '',
    contactEmailInput.value = '',
    contactAddressInput.value ='',
    contactGroupInput.value = '',
    contactNotesInput.value = '' ,
    contactImageInput.value = '' ,
    contactFavInput.checked = '' ,
    contactEmargInput.checked = '' 
}


function displayContact(){
    // 1- empty box
    var box=''

    // 2- do for loop on length of array
    for(  var i=0  ;  i<contactList.length  ;  i++  ){
        box+=`
                        <div class="contact-card col-12 col-sm-6 p-2">
                            <div class="inner p-3 shadow rounded-4">
                                <div>
                                    <div class="d-flex gap-3 align-items-start">
                                        <img src="images/contact-image.jpg"
                                            class="rounded-4 col-12">
                                        <div>
                                            <h3 class="fs-5">${contactList[i].userName}</h3>
                                            <div class="d-flex align-items-center gap-2">
                                                <div class="bg-primary bg-opacity-10 py-1 px-2 fit-content rounded-3">
                                                    <i class="fa-solid fa-phone text-primary small"></i>
                                                </div>
                                                <span class="text-secondary fw-medium">${contactList[i].userNumber}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-envelope text-purple small"></i>
                                        </div>
                                        <span class="text-secondary">${contactList[i].userEmail}</span>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-success bg-opacity-10 p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-location-dot text-success small"></i>
                                        </div>
                                        <span class="text-secondary">${contactList[i].userAddress}</span>
                                    </div>
                                    <div class="py-3">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <span class="small text-purple">${contactList[i].userGroup}</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="border-top border-1 border-secondary border-opacity-10 pt-3">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="d-flex gap-3">
                                            <div class="bg-success bg-opacity-10 py-1 px-2 rounded-2 fit-content">
                                                <i class="fa-solid fa-phone text-success small"></i>
                                            </div>
                                            <div class="bg-main bg-opacity-10 py-1 px-2 rounded-2 fit-content">
                                                <i class="fa-solid fa-envelope text-purple small"></i>
                                            </div>
                                        </div>
                                        <div class="d-flex gap-3 align-items-center">
                                        ${contactList[i].userFav?`<button onclick='toggleFav(${i})' class="border-0 bg-transparent"><i
                                                style="color: yellow" class="fa-solid fa-star"></i></button>`:`<button  onclick='toggleFav(${i})' class="border-0 bg-transparent"><i
                                                    class="fa-regular fa-star text-secondary"></i></button>`}
                                        ${contactList[i].userEmarg?`<button onclick=' toggleEmarg(${i})' class="border-0 bg-transparent"><i
                                                style="color: red" class="fa-solid fa-heart "></i></button>`:`<button onclick=' toggleEmarg(${i})' class="border-0 bg-transparent"><i
                                                    class="fa-regular fa-heart text-secondary"></i></button>` }
                                            <button onclick='clickPen(${i})' data-bs-toggle="modal" data-bs-target="#staticBackdrop" class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-pen text-secondary"></i></button>
                                            <button onclick='deleteContact(${i})' class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-trash text-secondary"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div> 
    `
    }

    // 3- push the box in the html document
    document.getElementById('total').innerHTML=contactList.length
    document.getElementById('contacts').innerHTML= box
}


function favContact(){
    favList=[]
    for(var i=0 ; i<contactList.length ;i++){
    if(contactList[i].userFav)
    {
        favList.push(contactList[i])
    }
}
}
function displayfavContact(){
    var box=''

    for(var i=0 ; i<favList.length ;i++){
        box +=`
            <div class="contact p-2 d-flex align-items-center justify-content-between gap-2 rounded-3">
                    <img src="images/contact-image.jpg" alt="favorite image" class="rounded-2">
                    <div class="contact-info me-auto">
                        <h6 class="small fw-medium m-0">${favList[i].userName }</h6>
                        <p class="text-secondary m-0">${favList[i].userNumber}</p>
                        </div>
                    <div class="call-bg bg-success bg-opacity-25 rounded-2 d-flex align-items-center justify-content-center">
                        <i class="fa-solid fa-phone text-success"></i>
                    </div>
            </div>
        `

    }
    document.getElementById('favorite-count').innerHTML=favList.length
    document.getElementById('favorite') .innerHTML = box

}
function toggleFav(i){
    contactList[i].userFav = !contactList[i].userFav
    localStorage.setItem('userContaineer',JSON.stringify(contactList))
    displayContact()
    favContact()
    displayfavContact()
}


function emargContact(){
    emargList=[]
    for(var i=0 ; i<contactList.length ; i++)
    {
        if(contactList[i].userEmarg)
        {
            emargList.push(contactList[i])
        }
    }
}
function displayemargContact(){
    var box=''


    for(var i=0 ; i<emargList.length ;i++ )
    {
        box+=`
        <div class="contact p-2 d-flex align-items-center justify-content-between gap-2 rounded-3">
                    <img src="images/contact-image.jpg" alt="favorite image" class="rounded-2">
            <div class="contact-info me-auto">
                    <h6 class="small fw-medium m-0">${emargList[i].userName}</h6>
                    <p class="text-secondary m-0">${emargList[i].userNumber}</p>
            </div>
            <div class="call-bg bg-success bg-opacity-25 rounded-2 d-flex align-items-center justify-content-center">
                    <i class="fa-solid fa-phone text-success"></i>
            </div>
        </div>
        `
    }
    document.getElementById('Emar-count').innerHTML=emargList.length
    document.getElementById('emergency').innerHTML=box
}
function toggleEmarg(i){
    contactList[i].userEmarg = !contactList[i].userEmarg
    localStorage.setItem('userContaineer',JSON.stringify(contactList))
    displayContact()
    emargContact()
    displayemargContact()
}


function deleteContact(i){
    contactList.splice(i,1)
    localStorage.setItem('userContaineer',JSON.stringify(contactList))
    displayContact()
    favContact()
    displayfavContact()
    emargContact()
    displayemargContact()
    
}

var currentI;
function clickPen(i){
    currentI=i
    
    document.getElementById('addBtn').classList.replace('d-block','d-none')
    document.getElementById('upBtn').classList.replace('d-none','d-block')

 contactNameInput.value = contactList[i].userName
 contactNumberInput.value = contactList[i].userNumber
 contactEmailInput.value = contactList[i].userEmail
 contactAddressInput.value = contactList[i].userAddress
 contactGroupInput.value = contactList[i].userGroup
 contactFavInput.checked = contactList[i].userFav
 contactEmargInput.checked = contactList[i].userEmarg

}
function updateContact(){
    var userContact ={
        userName:contactNameInput.value ,
        userNumber:contactNumberInput.value ,
        userEmail:contactEmailInput.value ,
        userAddress:contactAddressInput.value ,
        userGroup:contactGroupInput.value ,
        userNotes:contactNotesInput.value ,
        userImage:contactImageInput.value ,
        userFav:contactFavInput.checked ,
        userEmarg:contactEmargInput.checked ,
    }
    contactList.splice(currentI,1,userContact)
    localStorage.setItem('userContaineer',JSON.stringify(contactList))
    displayContact()
    favContact()
    displayfavContact()
    emargContact()
    displayemargContact()
    document.getElementById('addBtn').classList.replace('d-none','d-block')
    document.getElementById('upBtn').classList.replace('d-block','d-none')
}

document.getElementById("staticBackdrop").addEventListener("hidden.bs.modal",function(){
  document.getElementById("addBtn").classList.replace("d-none","d-block")
  document.getElementById("upBtn").classList.replace("d-block","d-none")
  clearValues()
 

})

var contactSearchInput = document.getElementById('searchInput')
function searchContact(){
    var box=''
    for(var i=0 ; i < contactList.length ; i++ )
    {
        if( contactList[i].userName.toLowerCase().includes(contactSearchInput.value.toLowerCase()) ||  contactList[i].userNumber.includes(contactSearchInput.value)){
            box+=`
                        <div class="contact-card col-12 col-sm-6 p-2">
                            <div class="inner p-3 shadow rounded-4">
                                <div>
                                    <div class="d-flex gap-3 align-items-start">
                                        <img src=""
                                            class="rounded-4 col-12">
                                        <div>
                                            <h3 class="fs-5">${contactList[i].userName}</h3>
                                            <div class="d-flex align-items-center gap-2">
                                                <div class="bg-primary bg-opacity-10 py-1 px-2 fit-content rounded-3">
                                                    <i class="fa-solid fa-phone text-primary small"></i>
                                                </div>
                                                <span class="text-secondary fw-medium">${contactList[i].userNumber}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-envelope text-purple small"></i>
                                        </div>
                                        <span class="text-secondary">${contactList[i].userEmail}</span>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-success bg-opacity-10 p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-location-dot text-success small"></i>
                                        </div>
                                        <span class="text-secondary">${contactList[i].userAddress}</span>
                                    </div>
                                    <div class="py-3">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <span class="small text-purple">${contactList[i].userGroup}</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="border-top border-1 border-secondary border-opacity-10 pt-3">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="d-flex gap-3">
                                            <div class="bg-success bg-opacity-10 py-1 px-2 rounded-2 fit-content">
                                                <i class="fa-solid fa-phone text-success small"></i>
                                            </div>
                                            <div class="bg-main bg-opacity-10 py-1 px-2 rounded-2 fit-content">
                                                <i class="fa-solid fa-envelope text-purple small"></i>
                                            </div>
                                        </div>
                                        <div class="d-flex gap-3 align-items-center">
                                        ${contactList[i].userFav?`<button onclick='toggleFav(${i})' class="border-0 bg-transparent"><i
                                                style="color: yellow" class="fa-solid fa-star"></i></button>`:`<button  onclick='toggleFav(${i})' class="border-0 bg-transparent"><i
                                                    class="fa-regular fa-star text-secondary"></i></button>`}
                                        ${contactList[i].userEmarg?`<button onclick=' toggleEmarg(${i})' class="border-0 bg-transparent"><i
                                                style="color: red" class="fa-solid fa-heart "></i></button>`:`<button onclick=' toggleEmarg(${i})' class="border-0 bg-transparent"><i
                                                    class="fa-regular fa-heart text-secondary"></i></button>` }
                                            <button onclick='clickPen(${i})' data-bs-toggle="modal" data-bs-target="#staticBackdrop" class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-pen text-secondary"></i></button>
                                            <button onclick='deleteContact(${i})' class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-trash text-secondary"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div> 
    `
        }
    }
    document.getElementById('contacts').innerHTML= box
}
