import { Response } from './../../core/models/api.interface';
import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserData, UserService } from '../../core/services/user.service';
import { error } from 'console';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';


@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  isLoading = false ;

  fields = ['name', 'email', 'password', 'rePassword', 'phone'];


  registerForm = new FormGroup({
    name : new FormControl( '' , [Validators.required , Validators.minLength(5) , Validators.maxLength(10)] ),
    email : new FormControl( '' , [Validators.required , Validators.email] ),
    password : new FormControl( '' , [Validators.required , Validators.pattern(/^[A-Z][a-z0-9]{5,10}$/)]),
    rePassword : new FormControl( '' , [Validators.required ]),
    phone : new FormControl( '' , [Validators.required , Validators.pattern(/^01[0125][0-9]{8}$/)] ),
  } , { validators : this.matchPasswordValidation});


  //

  constructor(private userService:UserService , private toastr:ToastrService  , private router:Router ){}

  register(value : UserData){
    this.isLoading = true ;
    this.userService.register(value).subscribe({
      next :(response)=>{
        this.isLoading = false ;
        console.log('Registration successful:' , response);
        localStorage.setItem('token' , response.token);
        this.userService.decodedToken(response.token);
        this.toastr.success('Registration successful'  , 'Success');
        this.router.navigate(['/home']);
      },
      error :(error)=>{
        this.isLoading = false ;
        console.error('Registration failed:' , error.error.message);
        this.toastr.error('error.error.message' , 'Error');
      }
    })
  }

  //

  handleSubmit(){

    console.log(this.registerForm.getError('noMatch'));

    if(this.registerForm.invalid){
      this.registerForm.markAllAsTouched();
       return;
    }
      const values = this.registerForm.value as UserData;
      this.register(values);
  }


  matchPasswordValidation(group:AbstractControl) : null | Record<string , any>{
    const password = group.get('password')?.value;
    const rePassword = group.get('rePassword')?.value;
    return password === rePassword ? null : {noMatch : {
      passwordValue : password ,
      rePasswordValue : rePassword
       }}}



  get nameController(){
    return this.registerForm.get('name')
  }
  get emailController(){
    return this.registerForm.get('email')
  }
  get passwordController(){
    return this.registerForm.get('password')
  }
  get rePasswordController(){
    return this.registerForm.get('rePassword')
  }
  get phoneController(){
    return this.registerForm.get('phone')
  }

}
