let id = document.getElementById("id");
let pages = document.getElementById("pages");
let author = document.getElementById("author");
let title = document.getElementById("title");
let description = document.getElementById("description");
let submit =document.getElementById("submit")
let clear =document.getElementById("clear");
let form=document.getElementById("form");
let body=document.getElementById("body");
let updatebtn =document.getElementById("update");
let searchbar=document.getElementById("Search1")
let bookContainer=[];
updatebtn.classList.add("d-none");

if(localStorage.getItem("books")){
    bookContainer=JSON.parse(localStorage.getItem("books"));
    display(bookContainer)
}

form.addEventListener("submit",function(e){
e.preventDefault();
add();
})
updatebtn.addEventListener("click",function(){
    update2();
})
searchbar.addEventListener("input",function(){
    search()
});

function add(){
    let book ={
        id:id.value,
        pages : pages.value,
        author:author.value,
        title:title.value,
        description:description.value
    }
bookContainer.push(book);
localStorage.setItem("books",JSON.stringify(bookContainer));
display(bookContainer);
clearform();


}

function display(variable){
var container=``;
for(let i=0; i<variable.length;i++){
    container += `
        <tr>
      <td>${variable[i].id}</td>
      <td>${variable[i].title}</td>
      <td>${variable[i].author}</td>
      <td>${variable[i].pages}</td>
      <td>
        <i onclick="update1(${i})" class="fa-regular fa-pen-to-square text-primary"></i>
        <i  onclick="removeone(${i})" class="fa-solid fa-trash  text-danger"></i>
      </td>
    </tr>`
}
body.innerHTML=container;
}

function clearform (){
    id.value=null;
    pages.value=null;
    author.value=null;
    title.value=null;
    description.value=null;
}

function removeone (index){
bookContainer.splice(index,1);
localStorage.setItem("books",JSON.stringify(bookContainer));
display(bookContainer);
}

function clearall (){
    bookContainer=[];
    display(bookContainer);

}

form.addEventListener("reset",function(e){
e.preventDefault();
clearall();
})

let updatedindex;
function update1 (index){
     updatedindex=index;
    submit.classList.add("d-none");
    updatebtn.classList.remove("d-none");
       id.value=bookContainer[index].id;
    pages.value=bookContainer[index].pages;
    author.value=bookContainer[index].author;
    title.value=bookContainer[index].title;
    description.value=bookContainer[index].description;
    

}

function update2(){
    submit.classList.remove("d-none");
    updatebtn.classList.add("d-none")
    bookContainer[updatedindex].id=id.value;
    bookContainer[updatedindex].pages=pages.value;
     bookContainer[updatedindex].author=author.value;
      bookContainer[updatedindex].title=title.value;
       bookContainer[updatedindex].description=description.value; 
       localStorage.setItem("books",JSON.stringify(bookContainer));
       display(bookContainer);
}
let filtered=[];
function search(){
    filtered=[];
    let text =searchbar.value.toLowerCase();
    
   for(let i =0 ; i<bookContainer.length;i++){
    if(bookContainer[i].title.toLowerCase().includes(text)){
        filtered.push(bookContainer[i]);

    }
   }
    display(filtered);

}

