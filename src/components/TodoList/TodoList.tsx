import type { FC } from "react";
import type { TTodo } from "../../types";
import { completeTodo, deleteTodo, fetchTodos, useIsLoading, useTodos } from "../../store";
import styles from './TodoList.module.scss';
import clsx from "clsx";


const TodoList: FC = () => {
  const todos = useTodos();
  const isLoading = useIsLoading();
  return (
    <>
      <button onClick={fetchTodos}>Загрузить todos</button>
      <div className={styles.todos}>
        <h1>Todo List</h1>
        {!isLoading ? (
          <ul className={styles.todos__list}>
            {todos.map((todo: TTodo) => (
              <li 
                key={todo.id}
                // className={todo.completed ? styles.todo__item_completed : ""}
                className={clsx(styles.todos__item, todo.completed && styles.todos__item_completed)}
              >
                <span
                  // className={`todo-text ${
                  //   todo.completed ? "completed-text" : ""
                  // }`}
                  className={clsx(styles.todos__text, todo.completed && styles.todos__text_completed)}
                >
                  {todo.todo}
                </span>
                <div className={styles.todos__actions}>
                  <button onClick={() => completeTodo(todo.id)}>
                    {todo.completed ? "✅" : "☑️"}
                  </button>
                  <button onClick={() => deleteTodo(todo.id)}>❌</button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          "Загрузка..."
        )}
      </div>
    </>
  );
};

export { TodoList };