import { Route, Routes, Navigate } from 'react-router-dom';
import { MainPage } from './components/MainPage';
import { TaskPage } from './components/TaskPage';
import { NotFoundTask } from './components/NotFoundTask';
import styles from './App.module.css';

export const App = () => {
  return (
    <div className={styles.app}>
      <Routes>
        <Route path='/' element={<MainPage />} />
        <Route path='/task/:id' element={<TaskPage />} />
        <Route path='/404' element={<NotFoundTask />} />
        <Route path='*' element={<Navigate to='/404' />} />
      </Routes>
    </div>
  )
}