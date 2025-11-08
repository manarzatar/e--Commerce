import { Category } from './../../core/models/api.interface';
import { Component, OnInit , HostListener } from '@angular/core';
import { ProductCartComponent } from "../../shared/components/product-cart/product-cart.component";
import { ProductService } from '../../core/services/product.service';
import { response } from 'express';
import { error } from 'console';
import { Product } from '../../core/models/api.interface';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { CategoryService } from '../../core/services/category.service';
import { TestPipe } from '../../shared/pipes/test-pipe';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../core/services/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-home',
  imports: [ProductCartComponent , CarouselModule , TestPipe , FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{
   showSearch = false;
  term = '';

  
  toggleSearch(event: MouseEvent) {
    event.stopPropagation(); 
    this.showSearch = !this.showSearch;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    const searchContainer = document.querySelector('.fixed.top-20.left-5');
    if (this.showSearch && searchContainer && !searchContainer.contains(target)) {
      this.showSearch = false;
    }
  }


  
[x: string]: any;
  
  products : Product[] = [];
  categories : Category[] = [];
  isLoading = false ;
 
  

  constructor(private productService:ProductService  , private categoryService:CategoryService  , private cartService:CartService , private toaster:ToastrService ){}


  ngOnInit(): void {
    this.getAllproducts();
    this.getCategories();
  }


  getAllproducts(){
    this.isLoading = true;

    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
   this.productService.getAllproducts({}).subscribe({
      next:(response)=>{
        this.isLoading = false;
        console.log(response.data);
        this.products = response.data;
      },
      error : (error)=>{
        this.isLoading = false;
        console.log(error);
      }
    })
  }

  getCategories(){
    this.categoryService.getCategories().subscribe({
      next : (res)=>{
        this.categories = res.data ;
      }
    })
  }
  

  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: true,
    navSpeed: 700,
    autoplay : true,
    autoplaySpeed : 500,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 7
      }
    },
    margin : 10 ,
    nav: false
  };



  
}
