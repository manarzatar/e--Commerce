import { Product } from './../../core/models/api.interface';
import { response } from 'express';
import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/product.service';
import { error } from 'console';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../core/services/cart.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [CarouselModule , CommonModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {

  isFavorite = false;

  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    autoplay : true,
    autoplaySpeed : 900,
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
    
    nav: false
  }

  Product : Product | null = null ;

  

  isLoading = false ;

  
  constructor(private  productService:ProductService   , private route : ActivatedRoute  , private cartService:CartService , private toaster:ToastrService  ){};

   
  ngOnInit():void{
    

    this.route.paramMap.subscribe(map=>{
      const id = map.get('id');
      this.isLoading = true ;
      this.getProductDetails(id!);
    })
  };



  getProductDetails(id:string){
    this.isLoading = true ;
     this.productService.getSpecificProduct(id).subscribe({
      next : (response) =>{
        if(response.data){
          this.isLoading = false ;
          this.Product = response.data ;
        }
      },
      error : (error) =>{
        this.isLoading = false ;
        console.error(error);
      },
     })
  };

  toggleFavorite() {
  this.isFavorite = !this.isFavorite;
}



}
