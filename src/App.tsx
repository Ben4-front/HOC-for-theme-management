import { useState, useRef } from 'react';
import { withTheme } from './hoc/withTheme';
import { UserCard } from './components/UserCard';
import { ThemeType } from './types';
import './App.css';

const UserCardWithTheme = withTheme(UserCard);

function App() {
  const [theme, setTheme] = useState<ThemeType>('light');

  const cardRef = useRef<HTMLDivElement>(null);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    if (cardRef.current) {
      console.log('DOM-элемент карточки:', cardRef.current);
      cardRef.current.style.transform = 'scale(1.02)';
      setTimeout(() => {
        if (cardRef.current) cardRef.current.style.transform = 'scale(1)';
      }, 150);
    }
  };

  return (
    <div className={`app-container ${theme}`}>
      <h1>HOC Theme</h1>
      
      <div className="controls">
        <button onClick={toggleTheme}>
          Переключить на {theme === 'light' ? 'Dark 🌙' : 'Light ☀️'}
        </button>
      </div>

      <div className="content">
        <UserCardWithTheme 
          theme={theme} 
          username="Иван Иванов" 
          email="ivan@example.com"
          ref={cardRef} 
        />
      </div>
    </div>
  );
}

export default App;