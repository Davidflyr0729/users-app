import { Component } from '@angular/core';
import { UserService } from '../service/user-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-list-component',
  imports: [CommonModule],
  templateUrl: './user-list-component.html',
  styleUrl: './user-list-component.css'
})
export class UserListComponent {

  data: { id: number; firstName: string; lastName: string }[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.llenarData();
  }

  llenarData() {
    this.userService.getData().subscribe(users => {
      this.data = users;
  });
}
}