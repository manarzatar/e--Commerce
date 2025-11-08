import { response } from 'express';
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { CartResponse, Response } from "../models/api.interface";
import { environment } from '../../../environments/environment.development';


@Injectable({
    providedIn : "root" 
})
export class  CartService {
    

    constructor (private http:HttpClient){}

    addProductToCart(productId: string):Observable<any> {
       return this.http.post(`${environment.baseUrl}/cart` , {productId} , {
            headers : {
                token : localStorage.getItem('token') || ''
            }
        })
    };

    updateProductQuantity(productId: string , count : number ):Observable<CartResponse> {
       return this.http.put<CartResponse>(`${environment.baseUrl}/cart/${productId}` , {count} , {
            headers : {
                token : localStorage.getItem('token') || ''
            }
        })
    };

    deleteSpecificProduct(productId: string):Observable<CartResponse> {
       return this.http.delete<CartResponse>(`${environment.baseUrl}/cart/${productId}` ,  {
            headers : {
                token : localStorage.getItem('token') || ''
            }
        })
    };

    deleteCart():Observable<any> {
       return this.http.delete(`${environment.baseUrl}/cart` ,  {
            headers : {
                token : localStorage.getItem('token') || ''
            }
        })
    };

    getUserCart():Observable<CartResponse> {
       return this.http.get<CartResponse>(`${environment.baseUrl}/cart` ,  {
            headers : {
                token : localStorage.getItem('token') || ''
            }
        })
    };

    
    checkoutSession(cart_id : string , shippingAddress : {details : string , phone : string , city : string}):Observable<{session : {url:string}}>{
        return this.http.post<{session : {url:string}}>(`${environment.baseUrl}/orders/checkout-session/${cart_id}?url=${environment.paymentUrl}` ,
            {
              shippingAddress:shippingAddress
        } , {
            headers : {
                token : localStorage.getItem('token') || ''
            }
        })

    };

    getUserOrders():Observable<any> {
       return this.http.get(`${environment.baseUrl}/orders` ,  
        {
        
            headers : {
                token : localStorage.getItem('token') || ''
            }
        })
    };


  
    
    
}



