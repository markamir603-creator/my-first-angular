
package com.bua.library.Controller;

import com.bua.library.Service.CategoryService;
import com.bua.library.model.Category;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:38659")
@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    @PostMapping("/create")
    public ResponseEntity<Void> createCategory(@RequestBody Category category) {
        categoryService.createCategory(category);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @GetMapping("/get-categories")
    public List<Category> getCategories() {
        return categoryService.getCategories();
    }

    @GetMapping("/get-category-by-id/{id}")
    public Category getCategoryById(@PathVariable Long id) {
        return categoryService.getCategoryId(id);
    }

    @GetMapping("/get-category")
    public Category getCategory(@RequestParam Long id) {
        return categoryService.getCategoryId(id);
    }

    @GetMapping("/get-categories-page")
    public Page<Category> getCategoriesPage(
            @RequestParam(defaultValue = "0") int pageNumber,
            @RequestParam(defaultValue = "5") int pageSize) {

        return categoryService.getCategoriesPage(pageNumber, pageSize);
    }

    @PatchMapping("/update-category-by-id/{id}")
    public Category updateCategory(
            @PathVariable Long id,
            @RequestBody Category updatedCategory) {

        return categoryService.updateCategory(id, updatedCategory);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCategory(@PathVariable Long id) {
        categoryService.deleteCategory(id);
        return ResponseEntity.noContent().build();
    }
}
