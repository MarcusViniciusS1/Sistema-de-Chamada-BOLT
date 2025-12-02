import React from 'react';
import { Link } from 'react-router-dom';
import { Bus, Users, Settings, LogOut, ChefHat } from 'lucide-react';
import { Usuario } from '../types';
import apaelogo from './img/APAE-Logo.png';

interface HeaderProps {
  usuario: Usuario;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ usuario, onLogout }) => {
  const getNavItems = () => {
    if (usuario.cargo === 'admin') {
      return [
        { path: '/', label: 'Dashboard', icon: <Bus className="w-4 h-4" /> },
        { path: '/cadastro-aluno', label: 'Alunos', icon: <Users className="w-4 h-4" /> },
        { path: '/cadastro-onibus', label: 'Ônibus', icon: <Bus className="w-4 h-4" /> },
        { path: '/modulo-porta', label: 'Porta', icon: <Settings className="w-4 h-4" /> },
        { path: '/refeitorio', label: 'Refeitório', icon: <ChefHat className="w-4 h-4" /> }
      ];
    }
    
    if (usuario.cargo === 'coordenadora') {
      return [
        { path: '/coordenadora', label: 'Lista de Chamada', icon: <Users className="w-4 h-4" /> },
        { path: '/coordenadora-onibus', label: 'Controle Ônibus', icon: <Bus className="w-4 h-4" /> }
      ];
    }

    if (usuario.cargo === 'coordenador_porta') {
      return [
        { path: '/modulo-porta', label: 'Controle Porta', icon: <Settings className="w-4 h-4" /> }
      ];
    }

    if (usuario.cargo === 'refeitorio') {
      return [
        { path: '/refeitorio', label: 'Refeitório', icon: <ChefHat className="w-4 h-4" /> }
      ];
    }

    return [
      { path: '/', label: 'Dashboard', icon: <Bus className="w-4 h-4" /> }
    ];
  };

  return (
    <header className="bg-blue-500 border-b-4 border-blue-600">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Logo APAE */}
          <div className="flex items-center space-x-2">
            <img
              src={apaelogo}
              alt="APAE Logo"
              className="h-10"
            />
            <div>
              <h1 className="text-lg font-bold text-white">Sistema APAE</h1>
              <p className="text-xs text-blue-100">Lista de Chamada</p>
            </div>
          </div>

          {/* Navegação */}
          <nav className="hidden md:flex space-x-4">
            {getNavItems().map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center space-x-1 px-2 py-1 rounded text-white hover:bg-blue-600 text-sm"
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Usuário */}
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm font-bold text-white">{usuario.nome}</p>
              <p className="text-xs text-blue-100 capitalize">{usuario.cargo}</p>
            </div>
            <button
              onClick={onLogout}
              className="p-2 text-white hover:bg-blue-600 rounded"
              title="Sair"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;