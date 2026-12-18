
package com.bua.library.Controller;

import com.bua.library.Service.AuthorService;
import com.bua.library.model.Author;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:38659")
@RestController
@RequestMapping("/api/authors")
public class AuthorController {

    @Autowired
    private AuthorService authorService;

    @PostMapping("/create")
    public ResponseEntity<Void> createAuthor(@RequestBody Author author) {
        authorService.createAuthor(author);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @GetMapping("/get-authors")
    public List<Author> getAuthors() {
        return authorService.getAuthors();
    }

    @GetMapping("/get-author-by-id/{id}")
    public Author getAuthorById(@PathVariable Long id) {
        return authorService.getAuthorId(id);
    }

    @GetMapping("/get-author")
    public Author getAuthor(@RequestParam Long id) {
        return authorService.getAuthorId(id);
    }

    @GetMapping("/get-authors-page")
    public Page<Author> getAuthorsPage(
            @RequestParam(defaultValue = "0") int pageNumber,
            @RequestParam(defaultValue = "5") int pageSize) {

        return authorService.getAuthorsPage(pageNumber, pageSize);
    }

    @PatchMapping("/update-author-by-id/{id}")
    public Author updateAuthor(
            @PathVariable Long id,
            @RequestBody Author updatedAuthor) {

        return authorService.updateAuthor(id, updatedAuthor);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAuthor(@PathVariable Long id) {
        authorService.deleteAuthor(id);
        return ResponseEntity.noContent().build();
    }
}
