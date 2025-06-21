
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';



@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent  {
    email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) { }

  ngOnInit(): void {
  }
  login() {
    this.auth.login(this.email);
    const role = this.auth.getRole();
   this.router.navigate([`/${role}`]);

  }
}


