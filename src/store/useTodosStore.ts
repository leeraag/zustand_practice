import axios from 'axios';
import { create, type StateCreator } from 'zustand';
import { createJSONStorage, devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

type TTodo = {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
};

interface IActions {
  fetchTodos: () => Promise<void>;
  completeTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
};

interface IInitialState {
  todos: TTodo[];
  isLoading: boolean;
}

interface ITodoState extends IInitialState, IActions {};

const initialState: IInitialState = {
  todos: [],
  isLoading: false,
};

const todoStore: StateCreator<
  ITodoState,
  [["zustand/immer", never], ["zustand/devtools", never], ["zustand/persist", unknown]]
> = (set) => ({
  ...initialState,
  fetchTodos: async () => {
    set({ isLoading: true}, false, "fetch-todos")
    
    try {
      const response = await axios.get('https://dummyjson.com/todos?limit=10');
      set({ todos: response.data.todos }, false, "fetch-todos/success");
    } catch (error) {
      console.error('Error fetching todos:', error);
      set({ todos: [] }, false, "fetch-todos/failed");
    } finally {
      set({ isLoading: false}, false, "fetch-todos/finally");
    }
  },
  completeTodo: (id: number) => {
    set((state) => {
      const currentTodo = state.todos.find((todo: { id: number; }) => todo.id === id);

      if (currentTodo) {
        currentTodo.completed = !currentTodo.completed
      };
    },
    false,
    "completeTodo"
    );
  },
  deleteTodo: (id: number) => {
    set(
      (state) => {
        const currentIndex = state.todos.findIndex((todo: TTodo) => todo.id === id);

        if (currentIndex !== -1) {
          state.todos.splice(currentIndex, 1);
        };
      },
      false,
      "deleteTodo"
    );
  },
});

const useTodoStore = create<ITodoState>()(
  immer(
    devtools(
      persist(todoStore, {
        name: 'todo-storage',
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({ todos: state.todos }),
      }),
    ),
  ),
);

export const useTodos = () => useTodoStore((state) => state.todos);
export const useIsLoading = () => useTodoStore((state) => state.isLoading);
export const fetchTodos = () => useTodoStore.getState().fetchTodos();
export const completeTodo = (id: number) => useTodoStore.getState().completeTodo(id);
export const deleteTodo = (id: number) => useTodoStore.getState().deleteTodo(id);