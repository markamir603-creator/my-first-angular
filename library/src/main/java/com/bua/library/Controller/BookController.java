
package com.bua.library.Controller;

import com.bua.library.Service.BookService;
import com.bua.library.model.Book;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin(origins = "http://localhost:38659")
@RestController
@RequestMapping("/api/books")
public class BookController {

    @Autowired
    private BookService bookService;

    @PostMapping("/create")
    public ResponseEntity<Void> createBook(@RequestBody Book book) {
        bookService.createBook(book);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @GetMapping("/get-books")
    public List<Book> getBooks() {
        return bookService.getBooks();
    }

    @GetMapping("/get-book-by-id/{id}")
    public Book getBookById(@PathVariable Long id) {
        return bookService.getBookId(id);
    }

    @GetMapping("/get-book")
    public Book getBook(@RequestParam Long id) {
        return bookService.getBookId(id);
    }

    @GetMapping("/get-books-page")
    public Page<Book> getBooksPage(
            @RequestParam(defaultValue = "0") int pageNumber,
            @RequestParam(defaultValue = "5") int pageSize) {

        return bookService.getBooksPage(pageNumber, pageSize);
    }

    @PatchMapping("/update-book-by-id/{id}")
    public Book updateBook(
            @PathVariable Long id,
            @RequestBody Book updatedBook) {

        return bookService.updateBook(id, updatedBook);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBook(@PathVariable Long id) {
        bookService.deleteBook(id);
        return ResponseEntity.noContent().build();
    }
}
