import type { RouteProps } from "react-router-dom";
import { CounterPage, PomodoroPage, TodosPage } from "../pages";

enum AppRouters {
    HOME = 'home',
    COUNTER = 'counter',
    TODOS = 'todos',
    POMODORO = 'pomodoro',
}

const RouteBasePath: Record<AppRouters, string> = {
    [AppRouters.HOME]: '/',
    [AppRouters.COUNTER]: '/counter',
    [AppRouters.TODOS]: '/todos',
    [AppRouters.POMODORO]: '/pomodoro',
};

const RoutePath: Record<AppRouters, string> = {
    [AppRouters.HOME]: RouteBasePath[AppRouters.HOME],
    [AppRouters.COUNTER]: RouteBasePath[AppRouters.COUNTER],
    [AppRouters.TODOS]: RouteBasePath[AppRouters.TODOS],
    [AppRouters.POMODORO]: RouteBasePath[AppRouters.POMODORO],
}

export const routeConfig: Record<AppRouters, RouteProps> = {
    [AppRouters.HOME]: {
        path: RoutePath.home,
        element: <>home</>,
    },
    [AppRouters.COUNTER]: {
        path: RoutePath.counter,
        element: <CounterPage />,
    },
    [AppRouters.TODOS]: {
        path: RoutePath.todos,
        element: <TodosPage />,
    },
    [AppRouters.POMODORO]: {
        path: RoutePath.pomodoro,
        element: <PomodoroPage />,
    },
};