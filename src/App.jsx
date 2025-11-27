import React from 'react';
import Profile from './components/Profile';
import Skills from './components/Skills';
import Experiences from './components/Experiences';
import dataMahasiswa from './data/dataMahasiswa.json';

function App() {
  return (
    <div className="app">
      <Profile data={dataMahasiswa.profile} />
      <Skills data={dataMahasiswa.skills} />
      <Experiences data={dataMahasiswa.experiences} />
      
      <footer className="footer">
        <p>© 2025 - Tugas Pemrograman Web Berbasis Framework</p>
      </footer>
    </div>
  );
}

export default App;