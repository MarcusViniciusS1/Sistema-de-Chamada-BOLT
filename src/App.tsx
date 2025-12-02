import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import CadastroAluno from './components/CadastroAluno';
import CadastroOnibus from './components/CadastroOnibus';
import ModuloPorta from './components/ModuloPorta';
import ModuloRefeitorio from './components/ModuloRefeitorio';
import ModuloCoordenadoraOnibus from './components/ModuloCoordenadoraOnibus';
import { Usuario } from './types';

function App() {
  const [usuarioLogado, setUsuarioLogado] = useState<Usuario | null>(null);

  if (!usuarioLogado) {
    return <Login onLogin={setUsuarioLogado} />;
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Header usuario={usuarioLogado} onLogout={() => setUsuarioLogado(null)} />

        <main className="container mx-auto px-4 py-4">
          <Routes>
            <Route path="/" element={<Dashboard usuario={usuarioLogado} />} />
            <Route path="/coordenadora-onibus" element={<ModuloCoordenadoraOnibus usuario={usuarioLogado} />} />
            <Route path="/cadastro-aluno" element={<CadastroAluno />} />
            <Route path="/cadastro-onibus" element={<CadastroOnibus />} />
            <Route path="/modulo-porta" element={<ModuloPorta />} />
            <Route path="/refeitorio" element={<ModuloRefeitorio />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;