var BookName = document.getElementById("BookName")
var BookURL = document.getElementById("BookURL")
var rowData = document.getElementById("rowData")
if(localStorage.getItem("list")== null){
    var list = []
}else{
    var list = JSON.parse(localStorage.getItem("list"))
    displayBook()
}
function addBook(){
   var add = {
    BookName: BookName.value ,
    BookURL : BookURL.value ,
   }
   list.push(add)
   localStorage.setItem("list",JSON.stringify(list))
   clearinput()
   displayBook()
}

function clearinput(){
    BookName.value = null
    BookURL.value = null
}

function displayBook(){
    var box = ''
    for(var i = 0 ; i < list.length ; i++ ){
        box += ` <hr class="my-2">
            <div class="col-md-6 col-lg-3 ">
                ${list[i].BookName}
            </div>
            <div class="col-md-6 col-lg-3 ">
                ${list[i].BookURL}
            </div>
            <div class="col-md-6 col-lg-3 px-0">
                <button onclick="visitBook(${i})" class="btn btn-success text-capitalize"> <span><i class="fa-solid fa-eye"></i></span> visit</button>
            </div>
            <div class="col-md-6 col-lg-3 px-0">
                  <button onclick="deleteBook(${i})" class="btn btn-danger text-capitalize"> <span><i class="fa-solid fa-trash"></i></span> delete</button>
            </div>`
    }
    localStorage.setItem("list" , JSON.stringify(list))
    rowData.innerHTML = box
}


function deleteBook(index){
    list.splice(index , 1)
    localStorage.setItem("list", JSON.stringify(list))
    displayBook()
    
}

function visitBook(){

  open("https://www.google.com/")
}



