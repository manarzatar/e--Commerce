
import { ProductCartComponent } from './shared/components/product-cart/product-cart.component';
import { Routes, ActivatedRoute } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { authGuard } from './core/guards/auth-guard';


export const routes: Routes = [
    {path: "" , redirectTo: "home" , pathMatch: "full"},
    {path: "home" , canActivate:[authGuard] ,  loadComponent: ()=>import('./features/home/home.component').then(m=>m.HomeComponent)},
    {path: "products" , loadComponent: ()=>import('./features/products/products.component').then(m=>m.ProductsComponent)},
    {path: "categories" , loadComponent: ()=>import('./features/categories/categories.component').then(m=>m.CategoriesComponent)},
    {path: "brands" , loadComponent: ()=>import('./features/brands/brands.component').then(m=>m.BrandsComponent)},
    {path: "cart" , loadComponent: ()=>import('./features/cart/cart.component').then(m=>m.CartComponent)},
    {path: "allorders" , loadComponent: ()=>import('./features/all-orders/all-orders.component').then(m=>m.AllOrdersComponent)},
    {path: "product-details/:id" , loadComponent: ()=>import('./features/product-details/product-details.component').then(m=>m.ProductDetailsComponent)},
    {path: "login" , loadComponent: ()=>import('./features/login/login.component').then(m=>m.LoginComponent)},
    {path: "register" , loadComponent: ()=>import('./features/register/register.component').then(m=>m.RegisterComponent)},
    {path: "reset-password" , loadComponent: ()=>import('./features/reset-password/reset-password.component').then(m=>m.ResetPasswordComponent)},
    {path: "**" , loadComponent: ()=>import('./features/notfound/notfound.component').then(m=>m.NotfoundComponent)},
];
