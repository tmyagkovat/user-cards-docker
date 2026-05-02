import React, { useState } from 'react';
import UserCard from './components/UserCard';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

const users = [
  {
    id: 1,
    name: 'Viktor Volkov',
    role: 'Frontend Dev',
    avatar: 'https://i.pravatar.cc/150?img=68',
    bio: 'React enjoyed. Dark mode lover. Writes clean shit.',
    stats: { projects: 47, followers: 2300 }
  },
  {
    id: 2,
    name: 'Anya Morozova',
    role: 'UI/UX Designer',
    avatar: 'https://i.pravatar.cc/150?img=47',
    bio: 'Pixels matter. Prototype fast. Break things.',
    stats: { projects: 32, followers: 1800 }
  },
  {
    id: 3,
    name: 'Maxim Krasnov',
    role: 'Backend Architect',
    avatar: 'https://i.pravatar.cc/150?img=12',
    bio: 'APIs are life. Rust is love. Coffee addict.',
    stats: { projects: 61, followers: 4100 }
  }
];

function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <header className="header">
        <h1 className="title">
          USER<span className="accent">CARDS</span>
        </h1>
        <ThemeToggle darkMode={darkMode} onToggle={() => setDarkMode(!darkMode)} />
      </header>
      <div className="card-grid">
        {users.map(user => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default App;