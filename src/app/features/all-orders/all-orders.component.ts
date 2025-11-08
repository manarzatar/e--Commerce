import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../core/services/cart.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-all-orders',
  imports : [CommonModule],
  templateUrl: './all-orders.component.html',
  styleUrls: ['./all-orders.component.css']
})
export class AllOrdersComponent implements OnInit {
  isLoading :boolean =  false;
  error: string = '';
  orders: any[] = []; 
  response : string = '';

  constructor(
    private cartService: CartService,
    private http: HttpClient,
    private toaster: ToastrService
  ) {}

  ngOnInit(): void {
    this.getUserOrders();
  }

  getUserOrders() {
    this.isLoading = true;
  
    this.cartService.getUserOrders().subscribe({
    next: (res) => {
        this.isLoading = false;
        
        this.orders = res.orders;
      
        console.log('Orders:', this.orders);

        if (this.orders.length > 0) {
          this.toaster.success('Orders loaded successfully!');
        } else {
          this.toaster.info('No orders found');
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.error = err.message;
        this.toaster.error('Error loading orders');
      }
    });
  }
  }

