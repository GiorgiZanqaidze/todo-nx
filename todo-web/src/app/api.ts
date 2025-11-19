import axios from 'axios';

const API_URL = 'http://localhost:3000/api/todos';

export interface Todo {
  _id: string;
  title: string;
  completed: boolean;
}

export const getTodos = async (): Promise<Todo[]> => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createTodo = async (title: string): Promise<Todo> => {
  const response = await axios.post(API_URL, { title });
  return response.data;
};

export const deleteTodo = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};

export const toggleTodo = async (id: string): Promise<Todo> => {
  const response = await axios.patch(`${API_URL}/${id}`);
  return response.data;
};
