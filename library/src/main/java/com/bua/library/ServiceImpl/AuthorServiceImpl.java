
package com.bua.library.ServiceImpl;

import com.bua.library.Repository.AuthorRepository;
import com.bua.library.Service.AuthorService;
import com.bua.library.model.Author;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AuthorServiceImpl implements AuthorService {

    @Autowired
    private AuthorRepository authorRepository;

    public void createAuthor(Author author) {
        authorRepository.save(author);
    }

    public List<Author> getAuthors() {
        return authorRepository.findAll();
    }

    public Author getAuthorId(Long id) {
        return authorRepository.findById(id).orElse(null);
    }

    public Author updateAuthor(Long id, Author updateAuthor) {
        Author existingAuthor = authorRepository.findById(id).orElse(null);

        if (existingAuthor == null) {
            return null;
        }

        existingAuthor.setName(updateAuthor.getName());
        existingAuthor.setEmail(updateAuthor.getEmail());

        return authorRepository.save(existingAuthor);
    }

    public Author deleteAuthor(Long id) {
        Author author = authorRepository.findById(id).orElse(null);

        if (author == null) {
            return null;
        }

        authorRepository.delete(author);
        return author;
    }

    public Page<Author> getAuthorsPage(int pageNumber, int pageSize) {
        Pageable pageable = PageRequest.of(pageNumber, pageSize);
        return authorRepository.findAll(pageable);
    }
}
