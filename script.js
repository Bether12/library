let library = [];

const shelf = document.querySelector(".shelf");
shelf.textContent="It seems that your library is empty. Add books with the button below.";
const dialog = document.querySelector("dialog");

function Book(title, author, pages, hasRead, notes){
    if(!new.target){
        throw Error("You must use the new keyword");
    }
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.hasRead = hasRead;
    this.notes = notes;
}

function addBookToLibrary(title, author, pages, hasRead, notes){
    const newBook = new Book(title, author, pages, hasRead, notes);
    library.push(newBook);
}

function showLibrary(){
    for (let book of library){
        if(!shelf){
            return;
        }
        const bookCard = document.createElement("div");
        bookCard.classList.add("card");
        bookCard.dataset.id = book.id;

        const title = document.createElement("p");
        title.textContent="Title: "+book.title;

        const author = document.createElement("p");
        author.textContent="Author: "+book.author;

        const pages = document.createElement("p");
        pages.textContent="Number of pages: "+book.pages;

        const hasRead = document.createElement("p");
        hasRead.textContent="Read: "+book.hasRead;

        const notes = document.createElement("p");
        notes.textContent="Additional information: "+book.notes;

        bookCard.append(title, author, pages, hasRead, notes);
        shelf.append(bookCard);
    }
    
}

const addBook = document.querySelector("#addBook")

addBook.addEventListener("click", ()=>{
    const form = document.querySelector("form");
    const add = document.querySelector("#add");
    form.reset();
    dialog.showModal();
    add.addEventListener("click", (e)=>{
        if(!form.checkValidity()){
            return;
        }
        e.preventDefault();
        shelf.textContent='';
        addBookToLibrary(form.elements["title"].value, form.elements["author"].value, 
            form.elements["pages"].value, form.elements["has-read"].value, form.elements["notes"].value);
        dialog.close();
        showLibrary();
    });
});