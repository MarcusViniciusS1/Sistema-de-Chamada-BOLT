import React, { useState } from 'react';
import { Heart, Bus } from 'lucide-react';
import { Usuario } from '../types';
import { usuarios } from '../data/mockData';

interface LoginProps {
  onLogin: (usuario: Usuario) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [credenciais, setCredenciais] = useState({ usuario: '', senha: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulação simples de login
    const usuario = usuarios.find(u => u.id === credenciais.usuario);
    if (usuario) {
      onLogin(usuario);
    } else {
      alert('Usuário não encontrado!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white border-2 border-gray-300 rounded p-6 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <div className="bg-blue-500 p-3 rounded">
              <Heart className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Sistema APAE</h1>
          <p className="text-gray-600">Lista de Chamada Digital</p>
        </div>

        {/* Formulário */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">
              Usuário
            </label>
            <input
              type="text"
              value={credenciais.usuario}
              onChange={(e) => setCredenciais({...credenciais, usuario: e.target.value})}
              className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-blue-500 focus:outline-none"
              placeholder="Digite seu ID de usuário"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">
              Senha
            </label>
            <input
              type="password"
              value={credenciais.senha}
              onChange={(e) => setCredenciais({...credenciais, senha: e.target.value})}
              className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-blue-500 focus:outline-none"
              placeholder="Digite sua senha"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded flex items-center justify-center space-x-2"
          >
            <Bus className="w-5 h-5" />
            <span>Entrar</span>
          </button>
        </form>

        {/* Usuários de teste */}
        <div className="mt-6 p-3 bg-gray-100 border-2 border-gray-300 rounded">
          <p className="text-sm font-bold text-gray-700 mb-2">Usuários de teste:</p>
          <div className="space-y-1 text-xs text-gray-600">
            <p>Admin: <code className="bg-white px-2 py-1 border border-gray-300 rounded">adm</code></p>
            <p>Coordenadora: <code className="bg-white px-2 py-1 border border-gray-300 rounded">cood</code></p>
            <p>Refeitório: <code className="bg-white px-2 py-1 border border-gray-300 rounded">ref</code></p>
            <p>Porta: <code className="bg-white px-2 py-1 border border-gray-300 rounded">port</code></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;