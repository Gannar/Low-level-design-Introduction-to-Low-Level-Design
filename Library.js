import { BorrowPolicy } from "./BorrowPolicy.js";

export class Library {
  constructor(eventBus) {
    this.books = [];
    this.users = [];
    this.loans = [];
    this.eventBus = eventBus;
  }

  addBook(book) {
    this.books.push(book);
  }

  addUser(user) {
    this.users.push(user);
  }

  borrowBook(userId, bookId) {
    const user = this.users.find(u => u.id === userId);
    const book = this.books.find(b => b.id === bookId);

    if (!book || !book.available) throw "Book not available";

    const userLoans = this.loans.filter(l => l.userId === userId);
    const max = BorrowPolicy[user.type].max;

    if (userLoans.length >= max) throw "Limit reached";

    book.available = false;
    this.loans.push({ userId, bookId });

    this.eventBus.emit("borrow", { user, book });
  }

  returnBook(bookId) {
    const loan = this.loans.find(l => l.bookId === bookId);
    if (!loan) return;

    const book = this.books.find(b => b.id === bookId);
    book.available = true;

    this.loans = this.loans.filter(l => l.bookId !== bookId);
    this.eventBus.emit("return", book);
  }
}
