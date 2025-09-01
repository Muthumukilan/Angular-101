import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

interface addTask{
  title:string,
  summary:string;
  dueDate:string
}

@Component({
  selector: 'app-add-new-task',
  imports: [FormsModule],
  templateUrl: './add-new-task.html',
  styleUrl: './add-new-task.css'
})
export class AddNewTask {
  @Output() cancel = new EventEmitter<void>();
  @Output() addingTask  = new EventEmitter<addTask>();
  title = '';
  summary = '';
  dueDate = '';

onCancel() {
  this.cancel.emit();
}

onSubmit(){
  this.addingTask.emit({
    title:this.title,
    dueDate:this.dueDate,
    summary:this.summary
  })
}

}
