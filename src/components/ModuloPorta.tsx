import React, { useState } from 'react';
import { Shield, Search, CheckCircle, XCircle, AlertCircle, Clock } from 'lucide-react';
import { alunos } from '../data/mockData';

const ModuloPorta: React.FC = () => {
  const [alunoId, setAlunoId] = useState('');
  const [resultado, setResultado] = useState<{
    tipo: 'sucesso' | 'ja_presente' | 'nao_encontrado' | null;
    aluno?: any;
    mensagem: string;
  }>({ tipo: null, mensagem: '' });

  const [historico, setHistorico] = useState<{
    aluno: string;
    hora: string;
    status: 'presente' | 'ja_presente' | 'erro';
  }[]>([]);

  const verificarAluno = () => {
    if (!alunoId.trim()) return;

    const aluno = alunos.find(a => 
      a.id === alunoId || 
      a.nomeCompleto.toLowerCase().includes(alunoId.toLowerCase())
    );

    const agora = new Date().toLocaleTimeString();

    if (!aluno) {
      setResultado({
        tipo: 'nao_encontrado',
        mensagem: `Aluno "${alunoId}" não encontrado no sistema.`
      });
      setHistorico(prev => [...prev, {
        aluno: alunoId,
        hora: agora,
        status: 'erro'
      }]);
    } else if (aluno.statusEmbarque === 'embarcou') {
      setResultado({
        tipo: 'ja_presente',
        aluno,
        mensagem: `${aluno.nomeCompleto} já está marcado como presente.`
      });
      setHistorico(prev => [...prev, {
        aluno: aluno.nomeCompleto,
        hora: agora,
        status: 'ja_presente'
      }]);
    } else {
      // Marcar como presente
      aluno.statusEmbarque = 'embarcou';
      setResultado({
        tipo: 'sucesso',
        aluno,
        mensagem: `${aluno.nomeCompleto} marcado como presente com sucesso!`
      });
      setHistorico(prev => [...prev, {
        aluno: aluno.nomeCompleto,
        hora: agora,
        status: 'presente'
      }]);
    }

    setAlunoId('');
    
    // Limpar resultado após 5 segundos
    setTimeout(() => {
      setResultado({ tipo: null, mensagem: '' });
    }, 5000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      verificarAluno();
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'presente':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'ja_presente':
        return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      case 'erro':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'presente':
        return 'bg-green-50 border-green-300';
      case 'ja_presente':
        return 'bg-yellow-50 border-yellow-300';
      case 'erro':
        return 'bg-red-50 border-red-300';
      default:
        return 'bg-gray-50 border-gray-300';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div className="bg-white border-2 border-gray-300 rounded p-4">
        <div className="flex items-center space-x-2 mb-4">
          <div className="p-2 bg-blue-500 rounded">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">Módulo da Porta</h1>
            <p className="text-sm text-gray-600">Controle de entrada dos alunos na escola</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-3 bg-green-50 border-2 border-green-300 rounded">
            <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-1" />
            <p className="text-xl font-bold text-green-600">
              {historico.filter(h => h.status === 'presente').length}
            </p>
            <p className="text-xs text-gray-800 font-bold">Presenças hoje</p>
          </div>
          <div className="text-center p-3 bg-yellow-50 border-2 border-yellow-300 rounded">
            <AlertCircle className="w-6 h-6 text-yellow-600 mx-auto mb-1" />
            <p className="text-xl font-bold text-yellow-600">
              {historico.filter(h => h.status === 'ja_presente').length}
            </p>
            <p className="text-xs text-gray-800 font-bold">Já presentes</p>
          </div>
          <div className="text-center p-3 bg-red-50 border-2 border-red-300 rounded">
            <XCircle className="w-6 h-6 text-red-600 mx-auto mb-1" />
            <p className="text-xl font-bold text-red-600">
              {historico.filter(h => h.status === 'erro').length}
            </p>
            <p className="text-xs text-gray-800 font-bold">Erros</p>
          </div>
        </div>
      </div>

      <div className="bg-white border-2 border-gray-300 rounded p-4">
        <h2 className="text-base font-bold text-gray-800 mb-4">Verificar Aluno</h2>

        <div className="flex space-x-3 mb-4">
          <div className="flex-1">
            <label className="block text-sm font-bold text-gray-700 mb-1">
              ID ou Nome do Aluno
            </label>
            <input
              type="text"
              value={alunoId}
              onChange={(e) => setAlunoId(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full px-3 py-3 text-base border-2 border-gray-300 rounded focus:border-blue-500 focus:outline-none"
              placeholder="Digite o ID ou nome do aluno"
              autoFocus
            />
          </div>
          <button
            onClick={verificarAluno}
            disabled={!alunoId.trim()}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white rounded flex items-center space-x-2 font-bold mt-6"
          >
            <Search className="w-5 h-5" />
            <span>Verificar</span>
          </button>
        </div>

        {resultado.tipo && (
          <div className={`p-4 rounded border-2 ${
            resultado.tipo === 'sucesso' ? 'bg-green-50 border-green-300' :
            resultado.tipo === 'ja_presente' ? 'bg-yellow-50 border-yellow-300' :
            'bg-red-50 border-red-300'
          }`}>
            <div className="flex items-center space-x-3">
              {resultado.tipo === 'sucesso' && <CheckCircle className="w-6 h-6 text-green-600" />}
              {resultado.tipo === 'ja_presente' && <AlertCircle className="w-6 h-6 text-yellow-600" />}
              {resultado.tipo === 'nao_encontrado' && <XCircle className="w-6 h-6 text-red-600" />}

              <div>
                <p className={`text-base font-bold ${
                  resultado.tipo === 'sucesso' ? 'text-green-700' :
                  resultado.tipo === 'ja_presente' ? 'text-yellow-700' :
                  'text-red-700'
                }`}>
                  {resultado.mensagem}
                </p>

                {resultado.aluno && (
                  <div className="mt-2 space-y-1">
                    <p className="text-sm text-gray-700">
                      <strong>Idade:</strong> {resultado.aluno.idade} anos • <strong>Sexo:</strong> {resultado.aluno.sexo}
                    </p>
                    <p className="text-sm text-gray-700">
                      <strong>Alimentação:</strong> {resultado.aluno.tipoAlimentar}
                      {resultado.aluno.alergia && ` • Alergia: ${resultado.aluno.alergia}`}
                    </p>
                    {resultado.aluno.deficiencia && (
                      <p className="text-sm text-gray-700">
                        <strong>Necessidade especial:</strong> {resultado.aluno.deficiencia}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="mt-4 p-3 bg-blue-50 border-2 border-blue-300 rounded">
          <h3 className="font-bold text-blue-700 mb-2 text-sm">Dicas de Uso:</h3>
          <ul className="text-xs text-gray-800 space-y-1">
            <li>• Digite o ID completo do aluno (ex: joao_001)</li>
            <li>• Ou digite parte do nome completo</li>
            <li>• Pressione Enter ou clique em Verificar</li>
            <li>• O sistema marcará automaticamente a presença</li>
          </ul>
        </div>
      </div>

      <div className="bg-white border-2 border-gray-300 rounded p-4">
        <h2 className="text-base font-bold text-gray-800 mb-3">Histórico de Hoje</h2>

        {historico.length === 0 ? (
          <p className="text-gray-600 text-center py-6 text-sm">Nenhum registro ainda hoje.</p>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {historico.slice().reverse().map((registro, index) => (
              <div
                key={index}
                className={`p-3 rounded border-2 ${getStatusColor(registro.status)} flex items-center justify-between`}
              >
                <div className="flex items-center space-x-2">
                  {getStatusIcon(registro.status)}
                  <span className="font-bold text-gray-800 text-sm">{registro.aluno}</span>
                </div>
                <span className="text-xs text-gray-800 font-bold">{registro.hora}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ModuloPorta;