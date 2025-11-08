import { Component } from '@angular/core';
import { Category, Product } from '../../core/models/api.interface';
import { ProductService } from '../../core/services/product.service';
import { CategoryService } from '../../core/services/category.service';
import { OwlOptions, CarouselModule } from 'ngx-owl-carousel-o';
import { ProductCartComponent } from "../../shared/components/product-cart/product-cart.component";
import { TestPipe } from "../../shared/pipes/test-pipe";

@Component({
  selector: 'app-products',
  imports: [ProductCartComponent, CarouselModule, TestPipe],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  [x: string]: any;
  
  products : Product[] = [];
  categories : Category[] = [];
  isLoading = false ;
 
  

  constructor(private productService:ProductService  , private categoryService:CategoryService){}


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
  }

}
