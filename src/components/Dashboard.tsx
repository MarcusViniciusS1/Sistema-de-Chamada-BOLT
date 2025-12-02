import React from 'react';
import { Bus, Users, AlertTriangle, CheckCircle } from 'lucide-react';
import { Usuario } from '../types';
import { onibus, alunos, paradas } from '../data/mockData';

interface DashboardProps {
  usuario: Usuario;
}

const Dashboard: React.FC<DashboardProps> = ({ usuario }) => {
  const totalAlunos = alunos.length;
  const alunosEmbarcados = alunos.filter(a => a.statusEmbarque === 'embarcou').length;
  const alunosFaltaram = alunos.filter(a => a.statusEmbarque === 'faltou').length;
  const alunosAguardando = alunos.filter(a => a.statusEmbarque === 'aguardando').length;

  return (
    <div className="space-y-4">
      {/* Cabeçalho do Dashboard */}
      <div className="bg-white border-2 border-gray-300 rounded p-4">
        <h2 className="text-xl font-bold text-gray-800 mb-1">
          Dashboard - Sistema de Embarque APAE
        </h2>
        <p className="text-gray-600 text-sm">
          Acompanhamento em tempo real do transporte escolar
        </p>
      </div>

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border-2 border-gray-300 rounded p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-gray-800">Total de Alunos</p>
              <p className="text-2xl font-bold text-blue-600">{totalAlunos}</p>
            </div>
            <Users className="w-10 h-10 text-blue-500" />
          </div>
        </div>

        <div className="bg-white border-2 border-gray-300 rounded p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-gray-800">Embarcaram</p>
              <p className="text-2xl font-bold text-green-600">{alunosEmbarcados}</p>
            </div>
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
        </div>

        <div className="bg-white border-2 border-gray-300 rounded p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-gray-800">Faltaram</p>
              <p className="text-2xl font-bold text-red-600">{alunosFaltaram}</p>
            </div>
            <AlertTriangle className="w-10 h-10 text-red-500" />
          </div>
        </div>

        <div className="bg-white border-2 border-gray-300 rounded p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-gray-800">Aguardando</p>
              <p className="text-2xl font-bold text-yellow-600">{alunosAguardando}</p>
            </div>
            <Bus className="w-10 h-10 text-yellow-500" />
          </div>
        </div>
      </div>

      {/* Mapeamento de Ônibus */}
      <div className="bg-white border-2 border-gray-300 rounded p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-3">Status dos Ônibus</h3>
        <div className="space-y-3">
          {onibus.map((bus) => {
            const paradaAtual = paradas[bus.paradaAtual];
            const alunosOnibus = alunos.filter(a => bus.rota.includes(a.paradaId));

            return (
              <div key={bus.id} className="border-2 border-gray-300 bg-gray-50 rounded p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full bg-${bus.cor.toLowerCase()}-500`}></div>
                    <h4 className="font-bold text-gray-800">{bus.nome}</h4>
                    <span className="text-sm text-gray-600">({bus.placa})</span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-800">Motorista: {bus.motorista}</p>
                    <p className="text-xs text-gray-800">
                      Alunos: {alunosOnibus.length}/{bus.capacidadeMaxima}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs font-bold text-gray-800">Parada Atual:</p>
                    <p className="text-sm text-gray-800">{paradaAtual?.nome || 'Não iniciado'}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-800">Progresso:</p>
                    <div className="w-full bg-gray-300 rounded h-2">
                      <div
                        className="bg-blue-500 h-2 rounded"
                        style={{ width: `${(bus.paradaAtual / bus.quantidadeParadas) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-800 mt-1">
                      {bus.paradaAtual}/{bus.quantidadeParadas} paradas
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lista de Alunos por Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Aguardando */}
        <div className="bg-white border-2 border-gray-300 rounded p-4">
          <h3 className="text-base font-bold text-yellow-700 mb-3">Aguardando Embarque</h3>
          <div className="space-y-2">
            {alunos
              .filter(a => a.statusEmbarque === 'aguardando')
              .map(aluno => (
                <div key={aluno.id} className="p-2 bg-yellow-100 border-2 border-yellow-300 rounded">
                  <p className="font-bold text-sm text-gray-800">{aluno.nomeCompleto}</p>
                  <p className="text-xs text-gray-800">
                    Parada: {paradas.find(p => p.id === aluno.paradaId)?.nome}
                  </p>
                </div>
              ))
            }
          </div>
        </div>

        {/* Embarcaram */}
        <div className="bg-white border-2 border-gray-300 rounded p-4">
          <h3 className="text-base font-bold text-green-700 mb-3">Embarcaram</h3>
          <div className="space-y-2">
            {alunos
              .filter(a => a.statusEmbarque === 'embarcou')
              .map(aluno => (
                <div key={aluno.id} className="p-2 bg-green-100 border-2 border-green-300 rounded">
                  <p className="font-bold text-sm text-gray-800">{aluno.nomeCompleto}</p>
                  <p className="text-xs text-green-700 font-bold">✓ Presente</p>
                </div>
              ))
            }
          </div>
        </div>

        {/* Faltaram */}
        <div className="bg-white border-2 border-gray-300 rounded p-4">
          <h3 className="text-base font-bold text-red-700 mb-3">Faltaram</h3>
          <div className="space-y-2">
            {alunos
              .filter(a => a.statusEmbarque === 'faltou')
              .map(aluno => (
                <div key={aluno.id} className="p-2 bg-red-100 border-2 border-red-300 rounded">
                  <p className="font-bold text-sm text-gray-800">{aluno.nomeCompleto}</p>
                  <p className="text-xs text-red-700 font-bold">⚠ Ausente</p>
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;