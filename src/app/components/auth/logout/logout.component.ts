import { Component } from '@angular/core';

@Component({
  selector: 'app-logout',
  templateUrl: './logout.component.html',
  styleUrl: './logout.component.css'
})
export class LogoutComponent {

  constructor() {
   
  }

  ngOnInit() {
    // Redirect to login page after logout
    window.location.href = '/login';
  }

}
