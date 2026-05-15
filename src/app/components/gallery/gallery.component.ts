import { Component, OnInit, signal, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CatApiService, Cat } from '../../services/cat-api.service';
import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

Swiper.use([Navigation, Pagination, Autoplay]);

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [
    CommonModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss'
})
export class GalleryComponent implements OnInit {
  @ViewChild('swiperContainer') swiperContainer!: ElementRef;

  cats = signal<Cat[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);
  swiper: Swiper | null = null;

  constructor(private catApiService: CatApiService) {}

  ngOnInit() {
    this.loadCats();
  }

  loadCats() {
    this.loading.set(true);
    this.error.set(null);

    this.catApiService.getCats(12).subscribe({
      next: (cats: Cat[]) => {
        this.cats.set(cats);
        this.loading.set(false);

        setTimeout(() => {
          this.initSwiper();
        }, 100);
      },
      error: (err) => {
        this.error.set('Erro ao carregar gatos. Tente novamente.');
        this.loading.set(false);
        console.error('Erro:', err);
      }
    });
  }

  initSwiper() {
    if (this.swiperContainer && !this.swiper) {
      this.swiper = new Swiper(this.swiperContainer.nativeElement, {
        modules: [Navigation, Pagination, Autoplay],
        loop: true,
        autoplay: {
          delay: 3000,
          disableOnInteraction: false
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev'
        },
        slidesPerView: 1,
        effect: 'fade',
        fadeEffect: {
          crossFade: true
        }
      });
    }
  }

  reloadGallery() {
    if (this.swiper) {
      this.swiper.destroy();
      this.swiper = null;
    }
    this.loadCats();
  }
}
