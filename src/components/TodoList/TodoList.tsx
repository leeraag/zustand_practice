import type { FC } from "react";
import clsx from "clsx";
import type { TTodo } from "../../types";
import { completeTodo, deleteTodo, fetchTodos, useIsLoading, useTodos } from "../../store";
import { Box, Button, CircularProgress, List, ListItem } from "@mui/material";
import styles from './TodoList.module.scss';

const TodoList: FC = () => {
  const todos = useTodos();
  const isLoading = useIsLoading();
  return (
    <div className={styles.todos}>
      <h1>Todo List</h1>
      {!isLoading ? (
        <>
        <Button onClick={fetchTodos}>Загрузить todos</Button>
        <List>
          {todos.map((todo: TTodo) => (
            <ListItem key={todo.id}>
              <span
                className={clsx(styles.todos__text, todo.completed && styles.todos__text_completed)}
              >
                {todo.todo}
              </span>
              <div className={styles.todos__actions}>
                <Button onClick={() => completeTodo(todo.id)}>
                  {todo.completed ? "✅" : "☑️"}
                </Button>
                <Button onClick={() => deleteTodo(todo.id)}>❌</Button>
              </div>
            </ListItem>
          ))}
        </List>
        </>
      ) : (
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <CircularProgress />
        </Box>
      )}
    </div>
  );
};

export { TodoList };