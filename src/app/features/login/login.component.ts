import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { UserData, UserDataLogin, UserService } from '../../core/services/user.service';



@Component({
  selector: 'app-login',
  imports: [ ReactiveFormsModule ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  isLoading = false ;

  fields = ['name', 'email', 'password', 'rePassword', 'phone'];


  loginForm = new FormGroup({
    
    email : new FormControl( '' , [Validators.required , Validators.email] ),
    password : new FormControl( '' , [Validators.required , Validators.pattern(/^[A-Z][a-z0-9]{5,10}$/)]),
   
  });


  //

  constructor(private userService : UserService , private toastr: ToastrService  , private router : Router ){}

  login(value : UserDataLogin){
    this.isLoading = true ;
    this.userService.login(value).subscribe({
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

    console.log(this.loginForm.getError('noMatch'));

    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
       return;
    }
      const values = this.loginForm.value as UserData;
      this.login(values);
  }
  
  get emailController(){
    return this.loginForm.get('email')
  }
  get passwordController(){
    return this.loginForm.get('password')
  }
  

}
