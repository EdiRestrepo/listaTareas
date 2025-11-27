import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Tareas } from './services/tareas';

@Component({
  selector: 'app-root',
  imports: [ CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('listaTareas');
  
  listaTareas = signal<string[]>([]);
  nuevaTarea = signal('');
  
  private _tareaService = inject(Tareas);


  ngOnInit(): void {
    this.listaTareas.set(this._tareaService.getTareas());
  }

  eliminarTarea(index: number) {
    this._tareaService.eliminarTarea(index);
    this.listaTareas.set(this._tareaService.getTareas());
  }

  agregarTarea() {
    if (this.nuevaTarea().trim().length === 0) {
      return;
    }
    this._tareaService.agregarTarea(this.nuevaTarea().trim());
    this.listaTareas.set(this._tareaService.getTareas());
    this.nuevaTarea.set('');
  }
}
