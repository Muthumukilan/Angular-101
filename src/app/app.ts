import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { User } from "./user/user";
import { DUMMY_USERS } from '../dummy-users';
import { Tasks } from "./tasks/tasks";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, User, Tasks],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  user = DUMMY_USERS
  selectedUser : string = "id"

  get userSelected(){
   return this.user.find((users)=>users.id === this.selectedUser)!;
  }
  


  onSelect(id: string) {
    this.selectedUser = id;
  }


  protected title = 'angular-101';
  

}
