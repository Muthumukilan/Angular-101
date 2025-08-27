import { Component, computed, EventEmitter, input, Input, Output, signal } from '@angular/core';
import { DUMMY_USERS } from '../../dummy-users';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {

  @Input({required:true}) name!:string;
  // name = input();
  @Input() avatar!:string;
  @Input() id!:string;
  @Output() userSelected = new EventEmitter();
  imagePath = computed(()=> "users/"+this.avatar)  
  onSelect() {
    this.userSelected.emit(this.id);
  } 
}
