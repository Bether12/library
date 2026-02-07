let library = [{title: "The Hobbit", author: "J. R. R. Tolkien", pages: 295, hasRead: "no", notes: "A classic novel"}];

const shelf = document.querySelector(".shelf");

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
        const bookCard = document.createElement("div");
        bookCard.classList.add("card");
        bookCard.append(
        document.createElement("p").textContent="Title: "+book.title,
        document.createElement("p").textContent="Author: "+book.author,
        document.createElement("p").textContent="Number of pages: "+book.pages,
        document.createElement("p").textContent="Read: "+book.hasRead,
        document.createElement("p").textContent="Additional information: "+book.notes
        );
        shelf.append(bookCard);
    }
    
}

showLibrary();