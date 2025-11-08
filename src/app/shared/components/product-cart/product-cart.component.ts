import { Component, Input} from '@angular/core';
import { Product } from '../../../core/models/api.interface';
import { RouterLink } from '@angular/router';
import { DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { TestPipe } from '../../pipes/test-pipe';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../core/services/cart.service';


@Component({
  selector: 'app-product-cart',
  imports: [RouterLink ,  TitleCasePipe ],
  templateUrl: './product-cart.component.html',
  styleUrl: './product-cart.component.css'
})
export class ProductCartComponent {
  today = new Date();

  @Input()

  product : Product = {} as Product;

  constructor ( private cartService:CartService , private toaster:ToastrService){}

  formatDate(date : Date){
    const day = date.getDay();
    const year = date.getFullYear();

    return `${day}/${year}`;
  };

  addProductToCart(pID : string){
     this.cartService.addProductToCart(pID).subscribe({
      next : (res)=>{
       this.toaster.success(res.message);
       console.log(res.message);
      },
      error : (err)=>{
        this.toaster.error(err.message);
      }
     })

  };


}
