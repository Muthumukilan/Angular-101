import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { User } from "./user/user";
import { DUMMY_USERS } from '../dummy-users';
import { Tasks } from "./tasks/tasks";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, User, Tasks, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  user = DUMMY_USERS
  selectedUser ?: string ;


  get userSelected(){
   return this.user.find((users)=>users.id === this.selectedUser)!;
  }
  


  onSelect(id: string) {
    this.selectedUser = id;
  }


  protected title = 'angular-101';
  

}
