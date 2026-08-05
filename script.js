// ==============================
// MINI LIBRARY MANAGER
// ==============================

let books = [];

// HTML Elements
const bookId = document.getElementById("bookId");
const title = document.getElementById("title");
const author = document.getElementById("author");

const addButton = document.querySelector(".add-book button");

const bookList = document.getElementById("book-list");

const totalBooksSpan = document.getElementById("totalBooks");
const availableBooksSpan = document.getElementById("availableBooks");
const borrowedBooksSpan = document.getElementById("borrowedBooks");

// Add Book
function addBook(id, titleText, authorText) {

    let book = {
        id: Number(id),
        title: titleText,
        author: authorText,
        available: true
    };

    books.push(book);

    displayBooks();
}

// Display Books
function displayBooks() {

    bookList.innerHTML = "";

    for (let book of books) {

        let status = book.available
            ? "Available"
            : "Borrowed";

        let button = book.available
            ? `<button onclick="borrowBook(${book.id})">Borrow</button>`
            : `<button onclick="returnBook(${book.id})">Return</button>`;

        bookList.innerHTML += `

        <tr>

        <td>${book.id}</td>

        <td>${book.title}</td>

        <td>${book.author}</td>

        <td>${status}</td>

        <td>

        ${button}

        <button onclick="removeBook(${book.id})">

        Remove

        </button>

        </td>

        </tr>

        `;
    }

    updateSummary();

}

// Borrow Book
function borrowBook(id){

    for(let book of books){

        if(book.id === id){

            book.available = false;

        }

    }

    displayBooks();

}

// Return Book
function returnBook(id){

    for(let book of books){

        if(book.id === id){

            book.available = true;

        }

    }

    displayBooks();

}

// Remove Book
function removeBook(id){

    for(let i=0;i<books.length;i++){

        if(books[i].id === id){

            books.splice(i,1);

            break;

        }

    }

    displayBooks();

}

// Update Summary
function updateSummary(){

    let available = 0;
    let borrowed = 0;

    for(let book of books){

        if(book.available){

            available++;

        }else{

            borrowed++;

        }

    }

    totalBooksSpan.textContent = books.length;

    availableBooksSpan.textContent = available;

    borrowedBooksSpan.textContent = borrowed;

}

// Add Button
addButton.addEventListener("click",function(){

    if(
        bookId.value === "" ||
        title.value === "" ||
        author.value === ""
    ){

        alert("Please fill all fields.");

        return;

    }

    addBook(
        bookId.value,
        title.value,
        author.value
    );

    bookId.value = "";
    title.value = "";
    author.value = "";

});

// Sample Books
addBook(101,"Atomic Habits","James Clear");
addBook(102,"Rich Dad Poor Dad","Robert Kiyosaki");
addBook(103,"Clean Code","Robert Martin");
addBook(104,"Think and Grow Rich","Napoleon Hill");