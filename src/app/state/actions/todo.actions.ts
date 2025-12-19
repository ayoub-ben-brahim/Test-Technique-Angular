import { createAction, props } from '@ngrx/store';
import { Todo } from '../../core/models/Todo';

export const loadTodos = createAction(
  '[Todo] Load Todos',
  props<{ userEmail: string }>()
);

export const addTodo = createAction('[Todo] Add Todo', props<{ todo: Todo }>());

export const updateTodo = createAction(
  '[Todo] Update Todo',
  props<{ todo: Todo }>()
);

export const deleteTodo = createAction(
  '[Todo] Delete Todo',
  props<{ id: string }>()
);

export const toggleTodo = createAction(
  '[Todo] Toggle Todo',
  props<{ id: string }>()
);

export const clearTodos = createAction('[Todo] Clear Todos');
