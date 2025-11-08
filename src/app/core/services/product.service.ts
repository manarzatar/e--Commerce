import { Product } from './../models/api.interface';
import { response } from 'express';
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Response } from "../models/api.interface";
import { environment } from '../../../environments/environment.development';

interface paginationPrameters {
    limit ?: number ;
    page ?: number;

}


@Injectable({
    providedIn : "root" 
})
export class  ProductService {

    constructor (private http:HttpClient){}
        getAllproducts({
            limit = 40 ,
            page = 1 ,
        }: paginationPrameters):Observable<Response<Product>>{
         return  this.http.get<Response<Product>>
         (`${environment.baseUrl}/products?limit=${limit}&page=${page}`);
        }

        getSpecificProduct(id:string):Observable<{data : Product}>{
         return this.http.get<{data:Product}>(`${environment.baseUrl}/products/${id}`);
        }
    
}