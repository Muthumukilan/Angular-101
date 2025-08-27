import { Component, computed, EventEmitter, Input, Output, signal } from '@angular/core';
import { DUMMY_USERS } from '../../dummy-users';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {

  @Input({required:true}) name!:string;
  @Input() avatar!:string;
  @Input() id!:string;
  @Output() userSelected = new EventEmitter();
  imagePath = computed(()=> "users/"+this.avatar)  
  onSelect() {
    this.userSelected.emit(this.id);
  } 
}
