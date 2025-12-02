import React, { useState, useEffect } from 'react';
import { Bus, CheckCircle, XCircle, AlertCircle, MapPin, Users, ArrowRight, AlertTriangle } from 'lucide-react';
import { Onibus, Parada, Aluno, Usuario } from '../types';
import { onibus as onibusData, paradas as paradasData, alunos as alunosData } from '../data/mockData';

interface ModuloCoordenadoraOnibusProps {
  usuario: Usuario;
}

const ModuloCoordenadoraOnibus: React.FC<ModuloCoordenadoraOnibusProps> = ({ usuario }) => {
  const [onibus, setOnibus] = useState<Onibus | null>(null);
  const [paradaAtualIndex, setParadaAtualIndex] = useState(0);
  const [alunosParada, setAlunosParada] = useState<Aluno[]>([]);
  const [registros, setRegistros] = useState<{
    alunoId: string;
    status: 'embarcou' | 'faltou';
    timestamp: Date;
  }[]>([]);
  const [mostrarForaPadrao, setMostrarForaPadrao] = useState(false);
  const [foraPadraoData, setForaPadraoData] = useState({ alunoId: '', motivo: '', parada: '' });

  useEffect(() => {
    const onibusEncontrado = onibusData.find(o => o.id === usuario.onibusId);
    if (onibusEncontrado) {
      setOnibus(onibusEncontrado);
      setParadaAtualIndex(0);
    }
  }, [usuario.onibusId]);

  useEffect(() => {
    if (onibus && onibus.rota.length > 0) {
      const paradaAtual = typeof onibus.rota[paradaAtualIndex] === 'string'
        ? paradasData.find(p => p.id === onibus.rota[paradaAtualIndex])
        : onibus.rota[paradaAtualIndex];

      if (paradaAtual) {
        const alunosDaParada = alunosData.filter(a =>
          paradaAtual.alunos?.includes(a.id) || a.paradaId === paradaAtual.id
        );
        setAlunosParada(alunosDaParada);
      }
    }
  }, [onibus, paradaAtualIndex]);

  if (!onibus) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white border rounded p-8 text-center">
          <h2 className="text-xl font-bold mb-2">Ônibus não encontrado</h2>
          <p className="text-gray-600">Você não está associada a nenhum ônibus.</p>
        </div>
      </div>
    );
  }

  const paradaAtual = typeof onibus.rota[paradaAtualIndex] === 'string'
    ? paradasData.find(p => p.id === onibus.rota[paradaAtualIndex])
    : onibus.rota[paradaAtualIndex];

  const marcarPresenca = (alunoId: string, status: 'embarcou' | 'faltou') => {
    const aluno = alunosData.find(a => a.id === alunoId);
    if (aluno) {
      aluno.statusEmbarque = status;
      setRegistros(prev => [...prev, {
        alunoId,
        status,
        timestamp: new Date()
      }]);
    }
  };

  const proximaParada = () => {
    if (paradaAtualIndex < onibus.rota.length - 1) {
      setParadaAtualIndex(paradaAtualIndex + 1);
    }
  };

  const paradaAnterior = () => {
    if (paradaAtualIndex > 0) {
      setParadaAtualIndex(paradaAtualIndex - 1);
    }
  };

  const getStatusAluno = (alunoId: string) => {
    const registro = registros.find(r => r.alunoId === alunoId);
    if (registro) return registro.status;

    const aluno = alunosData.find(a => a.id === alunoId);
    return aluno?.statusEmbarque;
  };

  const alunosEmbarcados = alunosParada.filter(a => getStatusAluno(a.id) === 'embarcou').length;
  const alunosFaltaram = alunosParada.filter(a => getStatusAluno(a.id) === 'faltou').length;
  const alunosAguardando = alunosParada.filter(a => {
    const status = getStatusAluno(a.id);
    return status !== 'embarcou' && status !== 'faltou';
  }).length;

  const totalEmbarcadosRota = registros.filter(r => r.status === 'embarcou').length;

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Header do Ônibus */}
      <div className="bg-white border rounded p-4">
        <div className="flex justify-between mb-3">
          <div>
            <h1 className="text-xl font-bold">{onibus.nome}</h1>
            <p className="text-sm text-gray-600">
              Motorista: {onibus.motorista} | Placa: {onibus.placa}
            </p>
          </div>
          <div className="text-right text-sm">
            <p className="text-gray-600">Monitora</p>
            <p className="font-semibold">{usuario.nome}</p>
          </div>
        </div>

        {/* Estatísticas Gerais */}
        <div className="grid grid-cols-4 gap-2">
          <div className="text-center p-2 bg-blue-50 border rounded">
            <p className="text-xl font-bold text-blue-600">{totalEmbarcadosRota}</p>
            <p className="text-xs">Embarcados</p>
          </div>
          <div className="text-center p-2 bg-gray-50 border rounded">
            <p className="text-xl font-bold">{paradaAtualIndex + 1}/{onibus.rota.length}</p>
            <p className="text-xs">Parada</p>
          </div>
          <div className="text-center p-2 bg-gray-50 border rounded">
            <p className="text-xl font-bold">{onibus.capacidadeMaxima}</p>
            <p className="text-xs">Capacidade</p>
          </div>
          <div className="text-center p-2 bg-gray-50 border rounded">
            <p className="text-xl font-bold">{onibus.rota.length}</p>
            <p className="text-xs">Paradas</p>
          </div>
        </div>
      </div>

      {/* Controle de Parada */}
      <div className="bg-white border rounded p-4">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={paradaAnterior}
            disabled={paradaAtualIndex === 0}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:cursor-not-allowed rounded text-sm"
          >
            Anterior
          </button>

          <div className="text-center flex-1 mx-4">
            <h2 className="text-lg font-bold">
              {paradaAtual?.nome || 'Parada não encontrada'}
            </h2>
            <p className="text-sm text-gray-600">{paradaAtual?.endereco}</p>
          </div>

          <button
            onClick={proximaParada}
            disabled={paradaAtualIndex === onibus.rota.length - 1}
            className="px-3 py-1 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-100 disabled:cursor-not-allowed text-white rounded text-sm"
          >
            Próxima
          </button>
        </div>

        {/* Estatísticas da Parada */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="text-center p-2 bg-green-50 border rounded">
            <p className="text-xl font-bold text-green-600">{alunosEmbarcados}</p>
            <p className="text-xs">Embarcaram</p>
          </div>
          <div className="text-center p-2 bg-red-50 border rounded">
            <p className="text-xl font-bold text-red-600">{alunosFaltaram}</p>
            <p className="text-xs">Faltaram</p>
          </div>
          <div className="text-center p-2 bg-yellow-50 border rounded">
            <p className="text-xl font-bold text-yellow-600">{alunosAguardando}</p>
            <p className="text-xs">Aguardando</p>
          </div>
        </div>

        {/* Lista de Alunos */}
        <div className="space-y-2">
          <h3 className="text-sm font-bold mb-2">
            Alunos Esperados ({alunosParada.length})
          </h3>

          {alunosParada.length === 0 ? (
            <p className="text-center text-gray-500 py-4">Nenhum aluno esperado nesta parada.</p>
          ) : (
            alunosParada.map((aluno) => {
              const status = getStatusAluno(aluno.id);

              return (
                <div
                  key={aluno.id}
                  className={`p-3 rounded border ${
                    status === 'embarcou'
                      ? 'bg-green-50 border-green-300'
                      : status === 'faltou'
                      ? 'bg-red-50 border-red-300'
                      : 'bg-white border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold">
                        {aluno.nomeCompleto}
                      </h4>
                      <div className="text-xs text-gray-800 font-medium mt-1">
                        {aluno.idade} anos • {aluno.sexo} • {aluno.tipoAlimentar}
                        {aluno.deficiencia && ` • ${aluno.deficiencia}`}
                        {aluno.alergia && ` • Alergia: ${aluno.alergia}`}
                      </div>
                    </div>

                    {status !== 'embarcou' && status !== 'faltou' && (
                      <div className="flex gap-2 ml-2">
                        <button
                          onClick={() => marcarPresenca(aluno.id, 'embarcou')}
                          className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded text-sm"
                        >
                          Embarcou
                        </button>
                        <button
                          onClick={() => marcarPresenca(aluno.id, 'faltou')}
                          className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-sm"
                        >
                          Faltou
                        </button>
                      </div>
                    )}

                    {(status === 'embarcou' || status === 'faltou') && (
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        status === 'embarcou'
                          ? 'bg-green-500 text-white'
                          : 'bg-red-500 text-white'
                      }`}>
                        {status === 'embarcou' ? 'Presente' : 'Faltou'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Botão Fora do Padrão */}
      <button
        onClick={() => setMostrarForaPadrao(true)}
        className="w-full px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded"
      >
        Fora do Padrão
      </button>

      {/* Resumo da Rota */}
      <div className="bg-white border rounded p-4">
        <h3 className="text-sm font-bold mb-2">Mapa da Rota</h3>
        <div className="space-y-2">
          {onibus.rota.map((parada, index) => {
            const p = typeof parada === 'string'
              ? paradasData.find(pd => pd.id === parada)
              : parada;

            const isConcluida = index < paradaAtualIndex;
            const isAtual = index === paradaAtualIndex;

            return (
              <div
                key={p?.id || index}
                className={`p-2 rounded border flex items-center justify-between ${
                  isAtual
                    ? 'bg-blue-50 border-blue-300'
                    : isConcluida
                    ? 'bg-green-50 border-green-300'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold ${
                    isAtual
                      ? 'bg-blue-500 text-white'
                      : isConcluida
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-300'
                  }`}>
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-sm">
                      {p?.nome || 'Parada'}
                    </p>
                    <p className="text-xs text-gray-800">{p?.endereco}</p>
                  </div>
                </div>
                {isAtual && (
                  <span className="px-2 py-1 bg-blue-500 text-white text-xs rounded">
                    Atual
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal Fora do Padrão */}
      {mostrarForaPadrao && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded max-w-md w-full p-6">
            <h3 className="text-lg font-bold mb-4">Embarque Fora do Padrão</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm mb-1">
                  Nome do Aluno
                </label>
                <input
                  type="text"
                  value={foraPadraoData.alunoId}
                  onChange={(e) => setForaPadraoData(prev => ({...prev, alunoId: e.target.value}))}
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  placeholder="Digite o nome"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">
                  Parada
                </label>
                <select
                  value={foraPadraoData.parada}
                  onChange={(e) => setForaPadraoData(prev => ({...prev, parada: e.target.value}))}
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                >
                  <option value="">Selecione a parada</option>
                  {onibus.rota.map((parada, index) => {
                    const p = typeof parada === 'string'
                      ? paradasData.find(pd => pd.id === parada)
                      : parada;
                    return (
                      <option key={p?.id || index} value={p?.nome || ''}>
                        {p?.nome || 'Parada'}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div>
                <label className="block text-sm mb-1">
                  Motivo
                </label>
                <textarea
                  value={foraPadraoData.motivo}
                  onChange={(e) => setForaPadraoData(prev => ({...prev, motivo: e.target.value}))}
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  rows={3}
                  placeholder="Motivo do embarque"
                />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => {
                  setMostrarForaPadrao(false);
                  setForaPadraoData({ alunoId: '', motivo: '', parada: '' });
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  if (foraPadraoData.alunoId && foraPadraoData.motivo && foraPadraoData.parada) {
                    alert(`Registro:\nAluno: ${foraPadraoData.alunoId}\nParada: ${foraPadraoData.parada}\nMotivo: ${foraPadraoData.motivo}`);
                    setForaPadraoData({ alunoId: '', motivo: '', parada: '' });
                    setMostrarForaPadrao(false);
                  } else {
                    alert('Preencha todos os campos!');
                  }
                }}
                className="flex-1 px-4 py-2 bg-orange-500 text-white rounded"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModuloCoordenadoraOnibus;
