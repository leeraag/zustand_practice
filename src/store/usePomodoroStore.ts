import { create, type StateCreator } from 'zustand';
import { createJSONStorage, devtools, persist } from 'zustand/middleware';
import type { TPomodoroMode, TPomodoroStatus } from '../types';

interface IInitialState {
  mode: TPomodoroMode;
  status: TPomodoroStatus;
  timeLeft: number;
  workDuration: number;
  breakDuration: number;
  
};

interface IActions {
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  tickTimer: () => void;
};

interface IPomodoroState extends IInitialState, IActions {};

const WORK_DURATION = 25 * 60;
const BREAK_DURATION = 5 * 60;

const initialState: IInitialState = {
  mode: 'work',
  status: 'idle',
  timeLeft: WORK_DURATION,
  workDuration: WORK_DURATION,
  breakDuration: BREAK_DURATION,
};

const pomodoroStore: StateCreator<
  IPomodoroState,
  [["zustand/devtools", never], ["zustand/persist", unknown]]
> = (set, get) => ({
  ...initialState,
  startTimer: () => set({ status: 'running' }, false, "startTimer"),
  pauseTimer: () => set({ status: 'paused' }, false, "pauseTimer"),
  resetTimer: () => set((state) => ({
    timeLeft: state.mode === 'work' ? state.workDuration : state.breakDuration,
    status: 'idle',
  }), false, "resetTimer"),
  tickTimer: () => {
    const { timeLeft, status, mode, workDuration, breakDuration } = get();
    if (status !== 'running' || timeLeft <= 0) return;
    
    const newTimeLeft = timeLeft - 1;

    if (newTimeLeft <= 0) {
      const nextMode = mode === 'work' ? 'break' : 'work';
      const duration = nextMode === 'work' ? workDuration : breakDuration;
      
      set({
        mode: nextMode,
        timeLeft: duration,
        status: 'idle',
      }, false, "tickTimer");

      return;
    }

    set({ timeLeft: newTimeLeft }, false, "tickTimer");
  },
});

const usePomodoroStore = create<IPomodoroState>()(
  devtools(
    persist(pomodoroStore, {
      name: 'pomodoro-storage',
      storage: createJSONStorage(() => localStorage),
    }),
  ),
);

export const useTimeLeft = () => usePomodoroStore((state) => state.timeLeft);
export const useMode = () => usePomodoroStore((state) => state.mode);
export const useWorkDuration = () => usePomodoroStore((state) => state.workDuration);
export const useBreakDuration = () => usePomodoroStore((state) => state.breakDuration);
export const useStatus = () => usePomodoroStore((state) => state.status);
export const startTimer = () => usePomodoroStore.getState().startTimer();
export const pauseTimer = () => usePomodoroStore.getState().pauseTimer();
export const resetTimer = () => usePomodoroStore.getState().resetTimer();
export const tickTimer = () => usePomodoroStore.getState().tickTimer();