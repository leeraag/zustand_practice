import type { RouteProps } from "react-router-dom";
import { CounterPage, TodosPage } from "../pages";

enum AppRouters {
    HOME = 'home',
    COUNTER = 'counter',
    TODOS = 'todos',
}

const RouteBasePath: Record<AppRouters, string> = {
    [AppRouters.HOME]: '/',
    [AppRouters.COUNTER]: '/counter',
    [AppRouters.TODOS]: '/todos',
};

const RoutePath: Record<AppRouters, string> = {
    [AppRouters.HOME]: RouteBasePath[AppRouters.HOME],
    [AppRouters.COUNTER]: RouteBasePath[AppRouters.COUNTER],
    [AppRouters.TODOS]: RouteBasePath[AppRouters.TODOS],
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
};