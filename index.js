// first functionality, and then styling.

// book object constructor

function Book (title, author, page){
    this.title = title
    this.author = author
    this.read = false
    this.page = page
    this.id = crypto.randomUUID()
}

// books array

let books = []

let harryPotter0 = new Book("Harry Potter 1", "JK Rowling", 255)
let harryPotter1 = new Book("Harry Potter 2", "JK Rowling", 345)
let harryPotter2 = new Book("Harry Potter 3", "JK Rowling", 245)
let harryPotter3 = new Book("Harry Potter 4", "JK Rowling", 745)
let harryPotter4 = new Book("Harry Potter 5", "JK Rowling", 755)
let harryPotter5 = new Book("Harry Potter 6", "JK Rowling", 723)
let harryPotter6 = new Book("Harry Potter 7", "JK Rowling", 144)
let harryPotter7 = new Book("Harry Potter X", "JK Rowling", 623)

books.push(harryPotter0)
books.push(harryPotter1)
books.push(harryPotter2)
books.push(harryPotter3)
books.push(harryPotter4)
books.push(harryPotter5)
books.push(harryPotter6)
books.push(harryPotter7)



// dom element connection

const bookForm = document.getElementById("book-form")

const formBookTitle = document.getElementById("form-book-title")
const formBookAuthor = document.getElementById("form-book-author")
const formBookPage = document.getElementById("form-book-page")

const formBookAdd = document.getElementById("form-book-add")

const bookSContainer = document.getElementById("books-container")

formBookAdd.addEventListener("click", (e) => {
    e.preventDefault()
    
    console.log(formBookTitle.value)

    if(formBookTitle.value !== "" && formBookAuthor.value !== "" 
        && formBookPage.value !== "" ){
            let bookTitle = formBookTitle.value
            let bookAuthor = formBookAuthor.value
            let bookPage = formBookPage.value

            let nBook = new Book(bookTitle, bookAuthor, bookPage)

            books.push(nBook)

            formBookTitle.value = ""
            formBookAuthor.value = ""
            formBookPage.value = ""
            
            refreshDisplay(books)
        }
    
})


// dom element creation function

//card 

function bookDisplay(booksList){
    for(const book of booksList){
        console.log(book.author, book.title, book.page, book.read)
        
        const bookTitleDisplay = document.createElement("p")
        bookTitleDisplay.textContent = book.title
        bookTitleDisplay.className = "book-title"

        const bookAuthorDisplay = document.createElement("p")
        bookAuthorDisplay.textContent = "by " + book.author
        bookAuthorDisplay.className = "book-author"

        const bookPageDisplay = document.createElement("p")
        bookPageDisplay.textContent = book.page + " pages"

        const bookReadDisplay = document.createElement("p")
        bookReadDisplay.textContent = book.read ? "Read" : "Unread"

        const buttonReadToggleDisplay = document.createElement("button")
        buttonReadToggleDisplay.textContent = book.read ? "Unread" : "Read"

        buttonReadToggleDisplay.addEventListener("click", (e) => {
            book.read = book.read ? false : true
            bookReadDisplay.textContent = book.read ? "Read" : "Unread"
            buttonReadToggleDisplay.textContent = book.read ? "Unread" : "Read"
            console.log(book.read)
        })

        const buttonBookDeleteDisplay = document.createElement("button")
        buttonBookDeleteDisplay.textContent = "Delete"
        buttonBookDeleteDisplay.id = book.id

        buttonBookDeleteDisplay.addEventListener("click", (e) => {
            console.log(e.currentTarget.id)
            console.log(books)
            books = books.filter(b => b.id !== e.currentTarget.id)
            console.log(books)
            refreshDisplay(books)
        })

        const cardDisplay = document.createElement("div")
        
        cardDisplay.className = "card"

        cardDisplay.appendChild(bookTitleDisplay)
        cardDisplay.appendChild(bookAuthorDisplay)
        cardDisplay.appendChild(bookPageDisplay)
        cardDisplay.appendChild(bookReadDisplay)
        cardDisplay.appendChild(buttonReadToggleDisplay)
        cardDisplay.appendChild(buttonBookDeleteDisplay)
        
        bookSContainer.appendChild(cardDisplay)
       
    
    }
}


// book object creation function(onclick)

// read/delete functions


function refreshDisplay(bookList){
    bookSContainer.replaceChildren()
    bookDisplay(bookList)
}

refreshDisplay(books)