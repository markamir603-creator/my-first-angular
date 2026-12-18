
package com.bua.library.Service;

import com.bua.library.model.Category;
import org.springframework.data.domain.Page;
import java.util.List;

public interface CategoryService {

    void createCategory(Category category);
    List<Category> getCategories();
    Category getCategoryId(Long id);
    Page<Category> getCategoriesPage(int pageNumber, int pageSize);
    Category updateCategory(Long id, Category category);
    Category deleteCategory(Long id);
}
