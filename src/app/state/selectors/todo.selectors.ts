import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TodoState } from '../reducers/todo.reducer';

export const selectTodoState = createFeatureSelector<TodoState>('todos');

export const selectAllTodos = createSelector(
  selectTodoState,
  (state: TodoState) => state.todos
);

export const selectActiveTodos = createSelector(selectAllTodos, (todos) =>
  todos.filter((t) => !t.completed)
);

export const selectCompletedTodos = createSelector(selectAllTodos, (todos) =>
  todos.filter((t) => t.completed)
);

export const selectTodoById = (id: string) =>
  createSelector(selectAllTodos, (todos) => todos.find((t) => t.id === id));
