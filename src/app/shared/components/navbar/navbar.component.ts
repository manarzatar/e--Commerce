import { Component, OnInit } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { FlowbiteService } from '../../../core/services/flowbite.service';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { UserService } from '../../../core/services/user.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [ CommonModule , RouterLink  , RouterLinkActive , RouterLinkActive ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})


export class NavbarComponent implements OnInit {
  isLogin = false ;

  pages : {title : string , path : string}[]= [
    {title:'home' , path:'home'},
    {title:'products' , path:'products'},
    {title:'categories' , path:'categories'},
    {title:'brands' , path:'brands'},
    {title:'cart' , path:'cart'},
  ];

  authPages : {title : string , path : string}[]= [
    {title:'login' , path:'login'},
    {title:'register' , path:'register'},
  ];

 constructor(private flowbiteService: FlowbiteService , private userService : UserService) {
   userService.isLogin.subscribe({
    next : (isLogin)=>{
      console.log((isLogin) , 'navbar');
       this.isLogin = isLogin ;
     }
   })  
  
 }

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
    /*this.userService.userData.subscribe({
      next : (user)=>{
          console.log(user , 'navbar');
          if(user != null){
             this.isLogin = true;
          }else{this.isLogin = false;}
      }
    })*/
  }
  logOut(){
    this.userService.logOut();
  };
}
