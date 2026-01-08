import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../components/navbar/navbar';
import { ProductList } from '../../components/product-list/product-list';
import { HeroBannerComponent } from '../../components/hero-banner/hero-banner';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, Navbar, ProductList, HeroBannerComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  selectedCategory: string = '';
  searchQuery: string = '';
  currentSlide = 0;

  slides = [
    { title: 'Fresh Fruits & Vegetables', category: 'fruits' },
    { title: 'Healthcare Essentials', category: 'medicine' },
    { title: 'Electronics Sale', category: 'electronics' }
  ];

  ngOnInit() {
    setInterval(() => {
      this.nextSlide();
    }, 4000);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }

  onCategorySelected(category: string) {
    this.selectedCategory = category;
    this.searchQuery = ''; // Clear search when category is selected
    setTimeout(() => {
      const element = document.getElementById('product-list-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  }

  onSearch(query: string) {
    this.searchQuery = query;
    this.selectedCategory = ''; // Clear category when searching
    setTimeout(() => {
      const element = document.getElementById('product-list-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  }
}
