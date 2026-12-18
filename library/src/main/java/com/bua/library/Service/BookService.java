
package com.bua.library.Service;

import com.bua.library.model.Book;
import org.springframework.data.domain.Page;
import java.util.List;

public interface BookService {

    void createBook(Book book);
    List<Book> getBooks();
    Book getBookId(Long id);
    Page<Book> getBooksPage(int pageNumber, int pageSize);
    Book updateBook(Long id, Book book);
    Book deleteBook(Long id);
}
