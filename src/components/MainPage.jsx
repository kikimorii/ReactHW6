import styles from '../App.module.css';
import { useState } from 'react';
import { NewTodoItem } from './NewTodoItem';
import { TodoList } from './TodoList';
import { Search } from './Search';
import { useGetTodos } from '../utils/utils';
import { Link } from 'react-router-dom';

export const MainPage = () => {
  const [todoList, setTodoList] = useState([]);
  const [isChangeList, setIsChangeList] = useState(false);
  const [serverURL, setServerURL] = useState('http://localhost:3000/todos');
  const [isLoading, setIsLoading] = useState(false);

  useGetTodos(serverURL, setIsLoading, setTodoList, setIsChangeList, isChangeList)

  return (
    <>
      <Search serverURL={serverURL} setServerURL={setServerURL} />
      <ul>
        <NewTodoItem setIsChangeList={setIsChangeList} />
        {isLoading
          ?
          <div className="loaderWrapper">
            <div className="loader"></div>
          </div>
          : <TodoList todoList={todoList} setIsChangeList={setIsChangeList} />
        }
      </ul>
    </>
  )
}