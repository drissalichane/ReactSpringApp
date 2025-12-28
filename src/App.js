import React, { useState } from 'react';
import CompteList from './components/CompteList';
import CompteForm from './components/CompteForm';
import './App.css';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleCompteAdded = () => {
    setRefreshKey(oldKey => oldKey + 1);
  };

  return (
    <div>
      <CompteForm onCompteAdded={handleCompteAdded} />
      <CompteList key={refreshKey} />
    </div>
  );
}

export default App;
