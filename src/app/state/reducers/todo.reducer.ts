import { createReducer, on } from '@ngrx/store';
import { Todo } from '../../core/models/Todo';
import * as TodoActions from '../actions/todo.actions';

export interface TodoState {
  todos: Todo[];
  currentUserEmail: string | null;
}

export const initialState: TodoState = {
  todos: [],
  currentUserEmail: null,
};

export const todoReducer = createReducer(
  initialState,
  on(TodoActions.loadTodos, (state, { userEmail }) => ({
    ...state,
    currentUserEmail: userEmail,
    todos: loadTodosFromStorage(userEmail),
  })),
  on(TodoActions.addTodo, (state, { todo }) => {
    const newTodos = [...state.todos, todo];
    saveTodosToStorage(state.currentUserEmail!, newTodos);
    return {
      ...state,
      todos: newTodos,
    };
  }),
  on(TodoActions.updateTodo, (state, { todo }) => {
    const newTodos = state.todos.map((t) => (t.id === todo.id ? todo : t));
    saveTodosToStorage(state.currentUserEmail!, newTodos);
    return {
      ...state,
      todos: newTodos,
    };
  }),
  on(TodoActions.deleteTodo, (state, { id }) => {
    const newTodos = state.todos.filter((t) => t.id !== id);
    saveTodosToStorage(state.currentUserEmail!, newTodos);
    return {
      ...state,
      todos: newTodos,
    };
  }),
  on(TodoActions.toggleTodo, (state, { id }) => {
    const newTodos = state.todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    saveTodosToStorage(state.currentUserEmail!, newTodos);
    return {
      ...state,
      todos: newTodos,
    };
  }),
  on(TodoActions.clearTodos, (state) => {
    if (state.currentUserEmail) {
      sessionStorage.removeItem(`todos_${state.currentUserEmail}`);
    }
    return {
      ...state,
      todos: [],
    };
  })
);

function loadTodosFromStorage(userEmail: string): Todo[] {
  const stored = sessionStorage.getItem(`todos_${userEmail}`);
  return stored ? JSON.parse(stored) : [];
}

function saveTodosToStorage(userEmail: string, todos: Todo[]): void {
  sessionStorage.setItem(`todos_${userEmail}`, JSON.stringify(todos));
}
