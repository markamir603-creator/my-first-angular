
package com.bua.library.ServiceImpl;

import com.bua.library.Repository.CategoryRepository;
import com.bua.library.Service.CategoryService;
import com.bua.library.model.Category;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryServiceImpl implements CategoryService {

    @Autowired
    private CategoryRepository categoryRepository;

    public void createCategory(Category category) {
        categoryRepository.save(category);
    }

    public List<Category> getCategories() {
        return categoryRepository.findAll();
    }

    public Category getCategoryId(Long id) {
        return categoryRepository.findById(id).orElse(null);
    }

    public Category updateCategory(Long id, Category updateCategory) {

        Category existingCategory = categoryRepository.findById(id).orElse(null);

        if (existingCategory == null) {
            return null;
        }

        existingCategory.setName(updateCategory.getName());
        existingCategory.setDescription(updateCategory.getDescription());

        return categoryRepository.save(existingCategory);
    }

    public Category deleteCategory(Long id) {

        Category category = categoryRepository.findById(id).orElse(null);
        if (category == null) {
            return null;
        }
        categoryRepository.delete(category);
        return category;
    }

    public Page<Category> getCategoriesPage(int pageNumber, int pageSize) {
        Pageable pageable = PageRequest.of(pageNumber, pageSize);
        return categoryRepository.findAll(pageable);
    }
}
