let library = [];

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