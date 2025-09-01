import { Component, EventEmitter, Input, Output } from '@angular/core';

interface taskDetails{
  id: string,
    userId: string,
    title: string,
    summary:string,
    dueDate: string
}

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.css'
})
export class Task {
onCompleted() {
  this.completed.emit(this.taskDetal.id);
}
  @Input() taskDetal!:taskDetails;
  @Output() completed = new EventEmitter<string>();
}
