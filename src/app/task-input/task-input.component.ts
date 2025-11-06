import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-input',
  imports: [CommonModule, FormsModule],
  template: `
    <h3>Task Input Component</h3>
    <div>
      <label for="task">New Task:</label>
      <input id="task" name="task" type="text" [(ngModel)]="taskName" />
      <button class="add-button" (click)="addTask()">Add</button>
    </div>
  
  `,
  styles: [`
    h3 {
      font-family: Arial, sans-serif;
      color: #333;
    }
    label {
      font-size: 16px;
      font-family: Arial, sans-serif;
      margin-right: 10px;
    }
    .add-button {
      font-size: 16px;
      font-family: Arial, sans-serif;
      background-color: #28a745;
      color: white;
      border: none;
      padding: 12px 30px; 
      border-radius: 5px;
      cursor: pointer;
      margin-left: 10px;
    }
    .add-button:hover {
      background-color: #218838;
    }
      input[type="text"] {
      padding: 10px;
      font-size: 16px;
      border: 1px solid #ccc;
      border-radius: 4px;
      width: 250px;
  `]
})
export class TaskInputComponent {
  taskName: string = '';

  @Output() taskAdded = new EventEmitter<string>();

  addTask() {
    if (this.taskName.trim()) {
      this.taskAdded.emit(this.taskName.trim());
      this.taskName = '';
    }
  }
}
