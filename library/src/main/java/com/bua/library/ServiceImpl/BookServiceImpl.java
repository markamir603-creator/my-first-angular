
package com.bua.library.ServiceImpl;

import com.bua.library.Repository.BookRepository;
import com.bua.library.Service.BookService;
import com.bua.library.model.Book;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookServiceImpl implements BookService {

    @Autowired
    private BookRepository bookRepository;

    public void createBook(Book book) {
        bookRepository.save(book);
    }

    public List<Book> getBooks() {
        return bookRepository.findAll();
    }

    public Book getBookId(Long id) {
        return bookRepository.findById(id).orElse(null);
    }

    public Book updateBook(Long id, Book updateBook) {

        Book existingBook = bookRepository.findById(id).orElse(null);

        if (existingBook == null) {
            return null;
        }

        existingBook.setTitle(updateBook.getTitle());
        existingBook.setPrice(updateBook.getPrice());
        existingBook.setAuthor(updateBook.getAuthor());
        existingBook.setCategory(updateBook.getCategory());

        return bookRepository.save(existingBook);
    }

    public Book deleteBook(Long id) {

        Book book = bookRepository.findById(id).orElse(null);

        if (book == null) {
            return null;
        }

        bookRepository.delete(book);

        return book;
    }

    public Page<Book> getBooksPage(int pageNumber, int pageSize) {

        Pageable pageable = PageRequest.of(pageNumber, pageSize);

        return bookRepository.findAll(pageable);
    }
}
