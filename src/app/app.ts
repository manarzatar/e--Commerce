import { FlowbiteService } from './core/services/flowbite.service';
import { Component, OnInit, signal, PLATFORM_ID, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { UserService } from './core/services/user.service';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet , NavbarComponent , FooterComponent ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected readonly title=signal('E-commerce');
  private userService = inject(UserService);
  private platformId = inject(PLATFORM_ID);
  ngOnInit():void{
    
    if(isPlatformBrowser(this.platformId)){
      const token = localStorage.getItem('token');
    if(token){
      this.userService.decodedToken(token);
    }
    }
    
  }
}
