import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Task {
  id: number;
  name: string;
  completed: boolean;
}

@Component({
  selector: 'app-task-list',
  imports: [CommonModule, FormsModule],
  template: `
  <h3>Task List</h3>
    <ul>
      <li *ngFor="let task of tasks; let i = index" [class.completed]="task.completed">
        <input
          type="checkbox"
          [checked]="task.completed"
          (change)="onToggleTaskCompletion(i)"
        />
        {{ i + 1 }} - {{ task.name }}
        <button class="delete-button" (click)="onDeleteTask(i)">Delete</button>
      </li>
    </ul>
  `,
  styles: [`
    h3 {
      font-family: Arial, sans-serif;
      color: #333;}
    .completed {
      text-decoration: line-through;
      color: gray;
    } 
    li {
      font-size: 16px;
      font-family: Arial, sans-serif;
      margin-bottom: 8px;
    }
    input [checkbox] {
      width: 5px;
      height: 5px;
    }
    .delete-button {
      font-size: 14px;
      font-family: Arial, sans-serif;
      background-color: #dc3545;
      color: white;
      border: none;
      padding: 10px 15px; 
      border-radius: 5px;
      cursor: pointer;
      margin-left: 10px;
      margin-top: 5px;
  }
    .delete-button:hover {
      background-color: #c82333;
    }
    `]
})
export class TaskListComponent {
  @Input() tasks: Task[] = [];
  @Output() taskToggle = new EventEmitter<number>();
  @Output() taskDelete = new EventEmitter<number>();

  onToggleTaskCompletion(index: number) {
    this.taskToggle.emit(index);
  }

  onDeleteTask(index: number) {
    this.taskDelete.emit(index);
  }
}
