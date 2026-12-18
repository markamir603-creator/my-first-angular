
import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';

interface Book {
  id: number;
  title: string;
  price: number;
  author?: { id: number; name?: string } | number;
  category?: { id: number; name?: string } | number;
  authorId?: number;
  categoryId?: number;
  author_id?: number;
  category_id?: number;
}

interface Author {
  id: number;
  name: string;
  email: string;
}

interface Category {
  id: number;
  name: string;
  description: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  // ================= NAVIGATION =================

  activeSection = 'books';

  navigate(section: string): void {
    this.activeSection = section;
  }

  // ================= API URLS =================

  private apiUrl = 'http://localhost:8087/api/books';
  private authorsApiUrl = 'http://localhost:8087/api/authors';
  private categoriesApiUrl = 'http://localhost:8087/api/categories';

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getBooks();
    this.getAuthors();
    this.getCategories();
  }

  // ================= BOOKS =================

  title = '';
  price: number | null = null;
  authorId: number | null = null;
  categoryId: number | null = null;

  books: Book[] = [];

  message = '';
  isSuccess = false;
  loading = false;

  editing = false;
  editingId: number | null = null;

  searchText = '';

  getAuthorId(book: Book): number | string {
    if (typeof book.author === 'number') {
      return book.author;
    }

    return book.author?.id ??
      book.authorId ??
      book.author_id ??
      '-';
  }

  getCategoryId(book: Book): number | string {
    if (typeof book.category === 'number') {
      return book.category;
    }

    return book.category?.id ??
      book.categoryId ??
      book.category_id ??
      '-';
  }

  getBooks(): void {
    this.loading = true;

    this.http.get<Book[]>(`${this.apiUrl}/get-books`)
      .pipe(
        finalize(() => {
          this.loading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (response) => {
          console.log('BOOKS RESPONSE:', response);

          this.books = response;
          this.message = '';
          this.isSuccess = true;

          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error('GET BOOKS ERROR:', error);

          this.message = 'Failed to load books!';
          this.isSuccess = false;

          this.cdr.detectChanges();
        }
      });
  }

  addBook(): void {
    if (
      !this.title.trim() ||
      this.price === null ||
      this.authorId === null ||
      this.categoryId === null
    ) {
      this.message = 'Please fill in all fields!';
      this.isSuccess = false;
      return;
    }

    const book = {
      title: this.title.trim(),
      price: this.price,
      author: { id: this.authorId },
      category: { id: this.categoryId }
    };

    this.loading = true;
    this.message = '';

    if (this.editing && this.editingId !== null) {
      this.updateBook(this.editingId, book);
      return;
    }

    this.http.post(`${this.apiUrl}/create`, book)
      .pipe(
        finalize(() => {
          this.loading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: () => {
          this.message = 'Book added successfully!';
          this.isSuccess = true;

          this.resetForm();
          this.getBooks();
        },
        error: (error) => {
          console.error('POST BOOK ERROR:', error);

          this.message = 'Failed to add book!';
          this.isSuccess = false;
        }
      });
  }

  updateBook(id: number, book: any): void {
    this.http.patch(
      `${this.apiUrl}/update-book-by-id/${id}`,
      book
    )
    .pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.detectChanges();
      })
    )
    .subscribe({
      next: () => {
        this.message = 'Book updated successfully!';
        this.isSuccess = true;

        this.resetForm();
        this.getBooks();
      },
      error: (error) => {
        console.error('PATCH BOOK ERROR:', error);

        this.message = 'Failed to update book!';
        this.isSuccess = false;
      }
    });
  }

  editBook(book: Book): void {
    this.editing = true;
    this.editingId = book.id;

    this.title = book.title;
    this.price = book.price;

    const authorId = this.getAuthorId(book);
    const categoryId = this.getCategoryId(book);

    this.authorId =
      typeof authorId === 'number' ? authorId : null;

    this.categoryId =
      typeof categoryId === 'number' ? categoryId : null;

    this.message = '';

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  deleteBook(id: number): void {
    const confirmed = confirm(
      'Are you sure you want to delete this book?'
    );

    if (!confirmed) return;

    this.loading = true;
    this.message = '';

    this.http.delete(`${this.apiUrl}/${id}`)
      .pipe(
        finalize(() => {
          this.loading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: () => {
          this.message = 'Book deleted successfully!';
          this.isSuccess = true;

          if (this.editingId === id) {
            this.resetForm();
          }

          this.getBooks();
        },
        error: (error) => {
          console.error('DELETE BOOK ERROR:', error);

          this.message = 'Failed to delete book!';
          this.isSuccess = false;
        }
      });
  }

  resetForm(): void {
    this.title = '';
    this.price = null;
    this.authorId = null;
    this.categoryId = null;

    this.editing = false;
    this.editingId = null;
  }

  cancelEdit(): void {
    this.resetForm();
    this.message = '';
  }

  get filteredBooks(): Book[] {
    const search = this.searchText.toLowerCase().trim();

    if (!search) return this.books;

    return this.books.filter(book =>
      book.title?.toLowerCase().includes(search) ||
      book.id?.toString().includes(search)
    );
  }

  // ================= AUTHORS =================

  authors: Author[] = [];

  authorName = '';
  authorEmail = '';

  authorMessage = '';
  authorIsSuccess = false;
  authorLoading = false;

  authorEditing = false;
  authorEditingId: number | null = null;

  getAuthors(): void {
    this.authorLoading = true;

    this.http.get<Author[]>(
      `${this.authorsApiUrl}/get-authors`
    )
    .pipe(
      finalize(() => {
        this.authorLoading = false;
        this.cdr.detectChanges();
      })
    )
    .subscribe({
      next: (response) => {
        console.log('AUTHORS RESPONSE:', response);
        this.authors = response;
      },
      error: (error) => {
        console.error('GET AUTHORS ERROR:', error);

        this.authorMessage = 'Failed to load authors!';
        this.authorIsSuccess = false;
      }
    });
  }

  addAuthor(): void {
    if (!this.authorName.trim() || !this.authorEmail.trim()) {
      this.authorMessage = 'Please fill in all author fields!';
      this.authorIsSuccess = false;
      return;
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailPattern.test(this.authorEmail.trim())) {
      this.authorMessage = 'Please enter a valid email!';
      this.authorIsSuccess = false;
      return;
    }

    const author = {
      name: this.authorName.trim(),
      email: this.authorEmail.trim()
    };

    this.authorLoading = true;
    this.authorMessage = '';

    const request =
      this.authorEditing && this.authorEditingId !== null
        ? this.http.patch(
            `${this.authorsApiUrl}/update-author-by-id/${this.authorEditingId}`,
            author
          )
        : this.http.post(
            `${this.authorsApiUrl}/create`,
            author
          );

    request
      .pipe(
        finalize(() => {
          this.authorLoading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: () => {
          this.authorMessage = this.authorEditing
            ? 'Author updated successfully!'
            : 'Author added successfully!';

          this.authorIsSuccess = true;

          this.resetAuthorForm();
          this.getAuthors();
        },
        error: (error) => {
          console.error('AUTHOR SAVE ERROR:', error);

          this.authorMessage = 'Failed to save author!';
          this.authorIsSuccess = false;
        }
      });
  }

  editAuthor(author: Author): void {
    this.authorEditing = true;
    this.authorEditingId = author.id;

    this.authorName = author.name;
    this.authorEmail = author.email;

    this.authorMessage = '';
  }

  deleteAuthor(id: number): void {
    const confirmed = confirm(
      'Are you sure you want to delete this author?'
    );

    if (!confirmed) return;

    this.authorLoading = true;

    this.http.delete(`${this.authorsApiUrl}/${id}`)
      .pipe(
        finalize(() => {
          this.authorLoading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: () => {
          this.authorMessage = 'Author deleted successfully!';
          this.authorIsSuccess = true;

          if (this.authorEditingId === id) {
            this.resetAuthorForm();
          }

          this.getAuthors();
        },
        error: (error) => {
          console.error('DELETE AUTHOR ERROR:', error);

          this.authorMessage = 'Failed to delete author!';
          this.authorIsSuccess = false;
        }
      });
  }

  resetAuthorForm(): void {
    this.authorName = '';
    this.authorEmail = '';

    this.authorEditing = false;
    this.authorEditingId = null;
  }

  cancelAuthorEdit(): void {
    this.resetAuthorForm();
    this.authorMessage = '';
  }

  // ================= CATEGORIES =================

  categories: Category[] = [];

  categoryName = '';
  categoryDescription = '';

  categoryMessage = '';
  categoryIsSuccess = false;
  categoryLoading = false;

  categoryEditing = false;
  categoryEditingId: number | null = null;

  getCategories(): void {
    this.categoryLoading = true;

    this.http.get<Category[]>(
      `${this.categoriesApiUrl}/get-categories`
    )
    .pipe(
      finalize(() => {
        this.categoryLoading = false;
        this.cdr.detectChanges();
      })
    )
    .subscribe({
      next: (response) => {
        console.log('CATEGORIES RESPONSE:', response);
        this.categories = response;
      },
      error: (error) => {
        console.error('GET CATEGORIES ERROR:', error);

        this.categoryMessage = 'Failed to load categories!';
        this.categoryIsSuccess = false;
      }
    });
  }

  addCategory(): void {
    if (!this.categoryName.trim()) {
      this.categoryMessage = 'Please enter category name!';
      this.categoryIsSuccess = false;
      return;
    }

    const category = {
      name: this.categoryName.trim(),
      description: this.categoryDescription.trim()
    };

    this.categoryLoading = true;
    this.categoryMessage = '';

    const request =
      this.categoryEditing && this.categoryEditingId !== null
        ? this.http.patch(
            `${this.categoriesApiUrl}/update-category-by-id/${this.categoryEditingId}`,
            category
          )
        : this.http.post(
            `${this.categoriesApiUrl}/create`,
            category
          );

    request
      .pipe(
        finalize(() => {
          this.categoryLoading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: () => {
          this.categoryMessage = this.categoryEditing
            ? 'Category updated successfully!'
            : 'Category added successfully!';

          this.categoryIsSuccess = true;

          this.resetCategoryForm();
          this.getCategories();
        },
        error: (error) => {
          console.error('CATEGORY SAVE ERROR:', error);

          this.categoryMessage = 'Failed to save category!';
          this.categoryIsSuccess = false;
        }
      });
  }

  editCategory(category: Category): void {
    this.categoryEditing = true;
    this.categoryEditingId = category.id;

    this.categoryName = category.name;
    this.categoryDescription = category.description ?? '';

    this.categoryMessage = '';
  }

  deleteCategory(id: number): void {
    const confirmed = confirm(
      'Are you sure you want to delete this category?'
    );

    if (!confirmed) return;

    this.categoryLoading = true;

    this.http.delete(`${this.categoriesApiUrl}/${id}`)
      .pipe(
        finalize(() => {
          this.categoryLoading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: () => {
          this.categoryMessage = 'Category deleted successfully!';
          this.categoryIsSuccess = true;

          if (this.categoryEditingId === id) {
            this.resetCategoryForm();
          }

          this.getCategories();
        },
        error: (error) => {
          console.error('DELETE CATEGORY ERROR:', error);

          this.categoryMessage = 'Failed to delete category!';
          this.categoryIsSuccess = false;
        }
      });
  }

  resetCategoryForm(): void {
    this.categoryName = '';
    this.categoryDescription = '';

    this.categoryEditing = false;
    this.categoryEditingId = null;
  }

  cancelCategoryEdit(): void {
    this.resetCategoryForm();
    this.categoryMessage = '';
  }

}
