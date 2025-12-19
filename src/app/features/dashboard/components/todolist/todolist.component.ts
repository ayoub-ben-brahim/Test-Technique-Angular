import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import * as TodoActions from '../../../../state/actions/todo.actions';
import {
  selectAllTodos,
  selectActiveTodos,
  selectCompletedTodos,
} from '../../../../state/selectors/todo.selectors';
import { Todo } from '../../../../core/models/Todo';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todolist.component.html',
  styleUrls: ['./todolist.component.scss'],
})
export class TodoListComponent implements OnInit, OnDestroy {
  todos$: Observable<Todo[]>;
  activeTodos$: Observable<Todo[]>;
  completedTodos$: Observable<Todo[]>;

  currentUser: string = '';
  showAddForm: boolean = false;
  editingTodo: Todo | null = null;

  
  title: string = '';
  description: string = '';
  priority: number = 3;
  dueDate: string = '';

  filterView: 'all' | 'active' | 'completed' = 'all';

  constructor(
    private store: Store,
    private authService: AuthService,
    private router: Router
  ) {
    this.todos$ = this.store.select(selectAllTodos);
    this.activeTodos$ = this.store.select(selectActiveTodos);
    this.completedTodos$ = this.store.select(selectCompletedTodos);
  }

  ngOnInit(): void {
    const user = this.authService.currentUserValue;
    if (user) {
      this.currentUser = user;
      this.store.dispatch(TodoActions.loadTodos({ userEmail: user }));
    }
  }

  ngOnDestroy(): void {
  
  }

  get displayedTodos$(): Observable<Todo[]> {
    switch (this.filterView) {
      case 'active':
        return this.activeTodos$;
      case 'completed':
        return this.completedTodos$;
      default:
        return this.todos$;
    }
  }

  openAddForm(): void {
    this.showAddForm = true;
    this.editingTodo = null;
    this.resetForm();
  }

  openEditForm(todo: Todo): void {
    this.editingTodo = todo;
    this.showAddForm = true;
    this.title = todo.title;
    this.description = todo.description;
    this.priority = todo.priority;
    this.dueDate = todo.dueDate;
  }

  resetForm(): void {
    this.title = '';
    this.description = '';
    this.priority = 3;
    this.dueDate = '';
  }

  closeForm(): void {
    this.showAddForm = false;
    this.editingTodo = null;
    this.resetForm();
  }

  saveTodo(): void {
    if (!this.title.trim() || !this.dueDate.trim()) {
      alert('Le titre ou date est requis');
      return;
    }

    if (this.editingTodo) {
     
      const updatedTodo: Todo = {
        ...this.editingTodo,
        title: this.title,
        description: this.description,
        priority: this.priority,
        dueDate: this.dueDate,
      };
      this.store.dispatch(TodoActions.updateTodo({ todo: updatedTodo }));
    } else {
     
      const newTodo: Todo = {
        id: this.generateId(),
        title: this.title,
        description: this.description,
        priority: this.priority,
        dueDate: this.dueDate,
        completed: false,
        userEmail: this.currentUser,
        createdAt: new Date().toISOString(),
      };
      this.store.dispatch(TodoActions.addTodo({ todo: newTodo }));
    }

    this.closeForm();
  }

  toggleComplete(id: string): void {
    this.store.dispatch(TodoActions.toggleTodo({ id }));
  }

  deleteTodo(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      this.store.dispatch(TodoActions.deleteTodo({ id }));
    }
  }

  logout(): void {
    this.store.dispatch(TodoActions.clearTodos());
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  getPriorityLabel(priority: number): string {
    const labels = [
      '',
      'Très basse',
      'Basse',
      'Moyenne',
      'Haute',
      'Très haute',
    ];
    return labels[priority] || 'Moyenne';
  }

  getPriorityClass(priority: number): string {
    return `priority-${priority}`;
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
