import { Component, Input } from '@angular/core';
import { Task } from "./task/task";
import { AddNewTask } from "./add-new-task/add-new-task";


interface addTask{
  title:string,
  summary:string;
  dueDate:string
}
@Component({
  selector: 'app-tasks',
  imports: [Task, AddNewTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class Tasks {
onCompleted(taskCompleted: string) {
  this.dummyTasks =  this.dummyTasks.filter((task)=>task.id !== taskCompleted);
}
  @Input() selectedUser!: string;
  @Input() userId!:string;
  isAddSelected = false;
   dummyTasks = [
  {
    id: 't1',
    userId: 'u1',
    title: 'Master Angular',
    summary:
      'Learn all the basic and advanced features of Angular & how to apply them.',
    dueDate: '2025-12-31',
  },
  {
    id: 't2',
    userId: 'u3',
    title: 'Build first prototype',
    summary: 'Build a first prototype of the online shop website',
    dueDate: '2024-05-31',
  },
  {
    id: 't3',
    userId: 'u3',
    title: 'Prepare issue template',
    summary:
      'Prepare and describe an issue template which will help with project management',
    dueDate: '2024-06-15',
  },
]

  get selectedUserTask(){
    return this.dummyTasks.filter((task)=> task.userId===this.userId);
  }

  onAddTaskSelected(){
    this.isAddSelected = true;
  }

  onCancel(){
    this.isAddSelected = false;
  }

  addingNewTask(newTask:addTask){
    this.dummyTasks.unshift({
      id:new Date().getTime().toString(),
      userId:this.userId,
      title:newTask.title,
      summary:newTask.summary,
      dueDate:newTask.dueDate,
    });
    this.isAddSelected=false;
  }
}
