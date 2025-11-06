// src/app/components/register/register.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  user: User = { username: '', email: '' };
  message: string = '';
  isLoading: boolean = false;

  constructor(private userService: UserService, private router: Router) {}

  registerUser() {
    if (!this.user.username || !this.user.email) {
      this.message = 'Please fill all fields!';
      return;
    }

    this.isLoading = true;
    this.userService.register(this.user).subscribe({
      next: (res) => {
        this.message = res.message;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.message = 'Registration failed!';
        this.isLoading = false;
      }
    });
  }

  goToLogs() {
    this.router.navigate(['/notifications']);
  }
}
