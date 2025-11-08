import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from '../services/user.service';

export const authGuard: CanActivateFn = (route, state) => {

  const userService = inject(UserService);
  const router = inject(Router);
  const isLogin = userService.isLogin.getValue();
  console.log({isLogin} , 'authGuard');


  if(isLogin){
    return true
  }else{
    return router.navigate(['./login']);
  }
};
