import { create, type StateCreator } from 'zustand';
import { createJSONStorage, devtools, persist } from 'zustand/middleware';

interface IInitialState {
  count: number;
  newCount: number;
};
interface IActions {
  increment: () => void;
  decrement: () => void;
};
interface ICounterState extends IInitialState, IActions {};

const initialState: IInitialState = {
  count: 0,
  newCount: 5,
};

const counterStore: StateCreator<
  ICounterState,
  // middlewares types
  [["zustand/devtools", never], ["zustand/persist", unknown]]
> = (set) => ({
  ...initialState,
  // action, flag "replace", action name
  // flag "replace", specify how zustand will works with update
  // false - zustand will merge changes with current state
  increment: () => 
    set((state) => ({ count: state.count + 1 }), false, "increment"),
  decrement: () => 
    set((state) => ({ count: state.count - 1 }), false, "decrement"),
});

const useCounterStore = create<ICounterState>()(
  // devtools middleware - bind redux devtools extension
  devtools(
    persist(counterStore, {
      name: 'counter-storage',
      // best practice - specify storage to use (optional)
      storage: createJSONStorage(() => localStorage),
      // specify which state to store
      partialize: (state) => ({ count: state.count }),
    }),
  ),
);

// custom selectors
export const useCount = () => useCounterStore((state) => state.count);
export const incrementCount = () => useCounterStore.getState().increment;
export const decrementCount = () => useCounterStore.getState().decrement;