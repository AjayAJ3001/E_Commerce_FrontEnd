import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero-banner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-banner.html',
  styleUrls: ['./hero-banner.css']
})
export class HeroBannerComponent implements OnInit {
  @Output() categorySelected = new EventEmitter<string>();
  
  currentSlide = 0;
  
  slides = [
    {
      title: 'Fresh Fruits & Vegetables',
      subtitle: 'Up to 30% OFF',
      description: 'Farm fresh produce delivered to your door',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      category: 'fruits'
    },
    {
      title: 'Healthcare Essentials',
      subtitle: '25% OFF on Medicines',
      description: 'Quality healthcare products at your fingertips',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      category: 'medicine'
    },
    {
      title: 'Electronics Sale',
      subtitle: 'Save up to 40%',
      description: 'Latest gadgets and electronics',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      category: 'electronics'
    }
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

  shopNow(category: string) {
    this.categorySelected.emit(category);
  }
}