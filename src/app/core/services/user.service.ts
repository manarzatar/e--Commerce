import { HttpClient } from "@angular/common/http";
import { Inject, Injectable, PLATFORM_ID } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { jwtDecode } from "jwt-decode";
import { Response } from "../models/api.interface";
import { isPlatformBrowser } from "@angular/common";
import { Router } from "@angular/router";
import { environment } from "../../../environments/environment.development";

export   interface UserData {
    name : string ;
    email : string ;
    password : string ;
    rePassword : string ;
    phone : string ;
}
export   interface UserDataLogin {
    email : string ;
    password : string ;
}
@Injectable({
    providedIn : "root" 
})
export class  UserService {

    userData : BehaviorSubject<any> = new BehaviorSubject(null);
    isLogin = new BehaviorSubject<boolean>(false);

    constructor (private http:HttpClient , @Inject(PLATFORM_ID) private platformId: any  , private router : Router){ 
        if(isPlatformBrowser(this.platformId)){
            const token = localStorage.getItem('token');
        if(token){
          this.decodedToken(token);
        }}}


    register(data : UserData):Observable<any>{
        return this.http.post(`${environment.baseUrl}/auth/signup` , data);
    };
    login(data : UserDataLogin):Observable<any>{
        return this.http.post(`${environment.baseUrl}/auth/signin` , data);
    };

    //!!!!!!! repeat password

    forgetPassword(data : {email : string}):Observable<any>{
        return this.http.post(`${environment.baseUrl}/auth/forgotPasswords` , data);
    };
    
    verifyCode(data : {resetCode : string}):Observable<any>{
        return this.http.post(`${environment.baseUrl}/auth/verifyResetCode` , data);
    };
    resetPassword(data : {email : string , newPassword : string}):Observable<any>{
        return this.http.put(`${environment.baseUrl}/auth/resetPassword` , data);
    };





    decodedToken(token : string){
       const decoded = jwtDecode(token);
      // this.userData.next(decoded);
       //return decoded ;
       if((decoded as any).id){
        this.isLogin.next(true);
       }
    }

    logOut(){
      if(isPlatformBrowser(this.platformId)){
        localStorage.removeItem('token');
        this.userData.next(null);
        this.router.navigate(['/login']);
      }
    }

}