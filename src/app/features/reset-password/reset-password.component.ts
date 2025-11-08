import { Router } from '@angular/router';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../core/services/user.service';
import { error } from 'console';


@Component({
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.css'
})
export class ResetPasswordComponent {
   step = 1;

   private toaster = inject(ToastrService);
   private userService = inject(UserService);
   private router = inject(Router)


   forgetPasswordGroup = new FormGroup({
    email: new FormControl('' , [Validators.required , Validators.email]),
   });



   verifyResetCodeGroup = new FormGroup({
    resetCode: new FormControl('' , [Validators.required , Validators.minLength(6)]),
   });


   resetPasswordGroup = new FormGroup({
    email: new FormControl('' , [Validators.required , Validators.email]),
    newPassword: new FormControl('' ,[Validators.required , Validators.minLength(6)]),
   });

   

   handleSubmitForgetPassword(){
    if(this.forgetPasswordGroup.invalid){
      this.forgetPasswordGroup.markAllAsTouched();
      return ;
    }
    this.forgetPasswordGroup.value.email;
    this.resetPasswordGroup.get('email')?.patchValue(this.forgetPasswordGroup.value.email  || '');


    this.userService.forgetPassword({email : this.forgetPasswordGroup.value.email!}).subscribe({
      next : (res)=>{
         this.step = 2 ;
      },
      error : (err)=>{
         this.toaster.error(err.message  , "" , {timeOut : 1500 });
      }
    })
    this.step = 2;
   }



   handleSubmitVerifyResetCode(){
    if(this.verifyResetCodeGroup.invalid){
      this.verifyResetCodeGroup.markAllAsTouched();
      return ;
    }
    this.userService.verifyCode({resetCode : this.verifyResetCodeGroup.value.resetCode!}).subscribe({
      next : (res)=>{
         this.step = 3 ;
      },
      error : (err)=>{
         this.toaster.error(err.message , "" , {timeOut : 1500 });
      }
    })
    this.step = 3;
   }



   handleSubmitResetPassword(){
    if(this.resetPasswordGroup.invalid){
      this.resetPasswordGroup.markAllAsTouched();
      return ;
    }
    this.toaster.success("Password Reset Successfully"  , "" , {timeOut : 1500 });
    this.userService.resetPassword({
      email : this.resetPasswordGroup.value.email! ,
      newPassword : this.resetPasswordGroup.value.newPassword!
    }).subscribe({
      next : (res)=>{
         this.toaster.success("Password Reset Successfully"  , "" , {timeOut : 1500 }); 
         localStorage.setItem('token' , res.token);
         this.userService.decodedToken(res.token);
         this.router.navigate(['./login']);
      },
      error : (err)=>{
         this.toaster.error(err.message  , "" , {timeOut : 1500 });
      }
    })
   }



}
