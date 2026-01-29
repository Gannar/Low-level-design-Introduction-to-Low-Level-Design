import { Book } from "./Book.js";
import { createUser } from "./UserFactory.js";
import { Library } from "./Library.js";
import { EventBus } from "./EventBus.js";

const events = new EventBus();
events.on("borrow", ({ user, book }) =>
  console.log(`${user.name} borrowed ${book.title}`)
);

const library = new Library(events);

library.addUser(createUser("STUDENT", 1, "Alice"));
library.addBook(new Book(101, "Clean Code"));

library.borrowBook(1, 101);
library.returnBook(101);
