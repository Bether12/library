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

Book.prototype.toggleRead = function(){
    if(this.hasRead === "Yes"){
        this.hasRead="No";
        return this.hasRead;
    }else{
        this.hasRead="Yes";
        return this.hasRead;
    }
};

function addBookToLibrary(title, author, pages, hasRead, notes){
    const newBook = new Book(title, author, pages, hasRead, notes);
    library.push(newBook);
}

function showLibrary(){
    shelf.innerHTML='';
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

        const remove = document.createElement("button");
        remove.classList.add("remove");
        remove.textContent="Remove Book";
        
        const readStatus = document.createElement("button");
        readStatus.classList.add("read-status");
        readStatus.textContent="Change Read";

        bookCard.append(title, author, pages, hasRead, notes, remove, readStatus);
        shelf.appendChild(bookCard);
    }
    
}

const addBook = document.querySelector("#addBook");
const form = document.querySelector("form");

addBook.addEventListener("click", ()=>{
    form.reset();
    dialog.showModal();
});
form.addEventListener("submit", (e)=>{
    if(!form.checkValidity()){
        return;
    }
    shelf.textContent='';
    addBookToLibrary(form.elements["title"].value, form.elements["author"].value, 
        form.elements["pages"].value, form.elements["has-read"].value, form.elements["notes"].value);
    showLibrary();
});

shelf.addEventListener("click", (e)=>{
    const removeButton = e.target.closest(".remove");
    const readButton = e.target.closest(".read-status");
    if(removeButton){
        library=library.filter((book)=>{return book.id !== removeButton.closest(".card").dataset.id});
        showLibrary();
        if(shelf.textContent===''){
            shelf.textContent="It seems that your library is empty. Add books with the button below.";
        }
    }else if(readButton){
        const card = readButton.closest(".card");
        const bookToChange = library.find((book)=> book.id===card.dataset.id);
        card.children[3].textContent=`Read: ${bookToChange.toggleRead()}`;
    }
});