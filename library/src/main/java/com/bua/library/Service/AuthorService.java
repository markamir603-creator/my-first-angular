
package com.bua.library.Service;

import com.bua.library.model.Author;
import org.springframework.data.domain.Page;
import java.util.List;

public interface AuthorService {

    void createAuthor(Author author);
    List<Author> getAuthors();
    Author getAuthorId(Long id);
    Page<Author> getAuthorsPage(int pageNumber, int pageSize);
    Author updateAuthor(Long id, Author author);
    Author deleteAuthor(Long id);
}
