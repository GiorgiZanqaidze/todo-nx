import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Todo, createTodo, deleteTodo, getTodos, toggleTodo } from './api';

const Container = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
  font-family: 'Inter', sans-serif;
`;

const Title = styled.h1`
  color: #333;
  text-align: center;
`;

const InputGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 2rem;
`;

const Input = styled.input`
  flex: 1;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
`;

const Button = styled.button`
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;

  &:hover {
    background-color: #0056b3;
  }
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
`;

const ListItem = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  border-bottom: 1px solid #eee;

  &:last-child {
    border-bottom: none;
  }
`;

const TodoText = styled.span<{ completed: boolean }>`
  flex: 1;
  margin-left: 10px;
  text-decoration: ${(props) => (props.completed ? 'line-through' : 'none')};
  color: ${(props) => (props.completed ? '#888' : '#333')};
  cursor: pointer;
`;

const DeleteButton = styled.button`
  background-color: #ff4d4d;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 5px 10px;
  cursor: pointer;

  &:hover {
    background-color: #cc0000;
  }
`;

export function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    const data = await getTodos();
    setTodos(data);
  };

  const handleAdd = async () => {
    if (!newTodo.trim()) return;
    const todo = await createTodo(newTodo);
    setTodos([...todos, todo]);
    setNewTodo('');
  };

  const handleToggle = async (id: string) => {
    const updatedTodo = await toggleTodo(id);
    setTodos(todos.map((t) => (t._id === id ? updatedTodo : t)));
  };

  const handleDelete = async (id: string) => {
    await deleteTodo(id);
    setTodos(todos.filter((t) => t._id !== id));
  };

  return (
    <Container>
      <Title>Todo App</Title>
      <InputGroup>
        <Input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new todo..."
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <Button onClick={handleAdd}>Add</Button>
      </InputGroup>
      <List>
        {todos.map((todo) => (
          <ListItem key={todo._id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggle(todo._id)}
            />
            <TodoText completed={todo.completed} onClick={() => handleToggle(todo._id)}>
              {todo.title}
            </TodoText>
            <DeleteButton onClick={() => handleDelete(todo._id)}>Delete</DeleteButton>
          </ListItem>
        ))}
      </List>
    </Container>
  );
}

export default App;
