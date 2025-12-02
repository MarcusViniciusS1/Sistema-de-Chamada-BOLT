import React, { useState } from 'react';
import { Bus, Save, X, Plus, Trash2, MapPin } from 'lucide-react';
import { Onibus, Parada } from '../types';

const CadastroOnibus: React.FC = () => {
  const [onibus, setOnibus] = useState<Partial<Onibus>>({
    nome: '',
    motorista: '',
    placa: '',
    cor: 'Azul',
    rota: [],
    capacidadeMaxima: 20,
    suporteDeficiencia: false,
    paradaAtual: 0
  });

  const [paradaTemp, setParadaTemp] = useState<Partial<Parada>>({
    nome: '',
    endereco: '',
    latitude: undefined,
    longitude: undefined
  });

  const [mostrarSucesso, setMostrarSucesso] = useState(false);

  const cores = ['Azul', 'Verde', 'Amarelo', 'Vermelho', 'Branco', 'Laranja', 'Rosa', 'Roxo'];

  const gerarId = (nome: string) => {
    return nome.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z_]/g, '');
  };

  const adicionarParada = () => {
    if (paradaTemp.nome && paradaTemp.endereco && paradaTemp.latitude && paradaTemp.longitude) {
      const novaParada: Parada = {
        id: gerarId(paradaTemp.nome),
        nome: paradaTemp.nome,
        endereco: paradaTemp.endereco,
        latitude: paradaTemp.latitude,
        longitude: paradaTemp.longitude,
        alunosEsperados: 0,
        alunos: [],
        ordem: (onibus.rota?.length || 0) + 1
      };

      setOnibus(prev => ({
        ...prev,
        rota: [...(prev.rota || []), novaParada]
      }));

      setParadaTemp({
        nome: '',
        endereco: '',
        latitude: undefined,
        longitude: undefined
      });
    }
  };

  const removerParada = (paradaId: string) => {
    setOnibus(prev => ({
      ...prev,
      rota: prev.rota?.filter(p => p.id !== paradaId) || []
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const novoOnibus: Onibus = {
      ...onibus as Onibus,
      id: gerarId(onibus.nome || ''),
      quantidadeParadas: onibus.rota?.length || 0
    };

    console.log('Novo ônibus cadastrado:', novoOnibus);
    setMostrarSucesso(true);

    setTimeout(() => {
      setMostrarSucesso(false);
      limparFormulario();
    }, 3000);
  };

  const limparFormulario = () => {
    setOnibus({
      nome: '',
      motorista: '',
      placa: '',
      cor: 'Azul',
      rota: [],
      capacidadeMaxima: 20,
      suporteDeficiencia: false,
      paradaAtual: 0
    });
    setParadaTemp({
      nome: '',
      endereco: '',
      latitude: undefined,
      longitude: undefined
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white border-2 border-gray-300 rounded p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 bg-green-500 rounded">
            <Bus className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Cadastro de Ônibus</h1>
            <p className="text-sm text-gray-600">Adicione um novo ônibus e configure sua rota</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Nome do Ônibus *
              </label>
              <input
                type="text"
                value={onibus.nome}
                onChange={(e) => setOnibus(prev => ({...prev, nome: e.target.value}))}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-green-500 focus:outline-none"
                placeholder="Ex: Ônibus Esperança"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Nome do Motorista *
              </label>
              <input
                type="text"
                value={onibus.motorista}
                onChange={(e) => setOnibus(prev => ({...prev, motorista: e.target.value}))}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-green-500 focus:outline-none"
                placeholder="Ex: João Silva"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Placa *
              </label>
              <input
                type="text"
                value={onibus.placa}
                onChange={(e) => setOnibus(prev => ({...prev, placa: e.target.value.toUpperCase()}))}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-green-500 focus:outline-none"
                placeholder="Ex: ABC-1234"
                maxLength={8}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Cor *
              </label>
              <select
                value={onibus.cor}
                onChange={(e) => setOnibus(prev => ({...prev, cor: e.target.value}))}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-green-500 focus:outline-none"
                required
              >
                {cores.map(cor => (
                  <option key={cor} value={cor}>{cor}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Capacidade Máxima *
              </label>
              <input
                type="number"
                min="10"
                max="50"
                value={onibus.capacidadeMaxima}
                onChange={(e) => setOnibus(prev => ({...prev, capacidadeMaxima: parseInt(e.target.value)}))}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-green-500 focus:outline-none"
                required
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="suporteDeficiencia"
                checked={onibus.suporteDeficiencia}
                onChange={(e) => setOnibus(prev => ({...prev, suporteDeficiencia: e.target.checked}))}
                className="w-5 h-5 text-green-600 rounded"
              />
              <label htmlFor="suporteDeficiencia" className="ml-3 text-sm font-bold text-gray-700">
                Suporte a pessoas com deficiência
              </label>
            </div>
          </div>

          <div className="border-t-2 border-gray-300 pt-4">
            <h3 className="text-base font-bold text-gray-800 mb-3 flex items-center">
              <MapPin className="w-5 h-5 mr-2" />
              Configuração da Rota
            </h3>

            <div className="bg-gray-50 border-2 border-gray-300 rounded p-4 mb-4">
              <h4 className="font-bold text-gray-700 mb-3">Adicionar Nova Parada</h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-1">
                    Nome da Parada *
                  </label>
                  <input
                    type="text"
                    value={paradaTemp.nome}
                    onChange={(e) => setParadaTemp(prev => ({...prev, nome: e.target.value}))}
                    className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-green-500 focus:outline-none"
                    placeholder="Ex: Centro da Cidade"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-1">
                    Endereço *
                  </label>
                  <input
                    type="text"
                    value={paradaTemp.endereco}
                    onChange={(e) => setParadaTemp(prev => ({...prev, endereco: e.target.value}))}
                    className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-green-500 focus:outline-none"
                    placeholder="Ex: Rua Principal, 123"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">
                    Latitude *
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={paradaTemp.latitude || ''}
                    onChange={(e) => setParadaTemp(prev => ({...prev, latitude: e.target.value ? parseFloat(e.target.value) : undefined}))}
                    className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-green-500 focus:outline-none"
                    placeholder="Ex: -23.550520"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">
                    Longitude *
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={paradaTemp.longitude || ''}
                    onChange={(e) => setParadaTemp(prev => ({...prev, longitude: e.target.value ? parseFloat(e.target.value) : undefined}))}
                    className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-green-500 focus:outline-none"
                    placeholder="Ex: -46.633308"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={adicionarParada}
                disabled={!paradaTemp.nome || !paradaTemp.endereco || !paradaTemp.latitude || !paradaTemp.longitude}
                className="mt-4 w-full px-4 py-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded flex items-center justify-center space-x-2 font-bold"
              >
                <Plus className="w-4 h-4" />
                <span>Adicionar Parada</span>
              </button>
            </div>

            {onibus.rota && onibus.rota.length > 0 && (
              <div className="bg-gray-50 border-2 border-gray-300 rounded p-4">
                <h4 className="font-bold text-gray-800 mb-3">
                  Rota Configurada ({onibus.rota.length} paradas)
                </h4>
                <div className="space-y-2">
                  {onibus.rota.map((parada, index) => (
                    <div key={parada.id} className="flex items-start justify-between p-3 bg-white border-2 border-gray-300 rounded">
                      <div className="flex items-start space-x-3 flex-1">
                        <span className="flex items-center justify-center w-7 h-7 bg-green-500 text-white rounded-full text-sm font-bold shrink-0">
                          {index + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-gray-800">{parada.nome}</p>
                          <p className="text-sm text-gray-800 mb-1">{parada.endereco}</p>
                          <div className="flex items-center space-x-4 text-xs text-gray-800">
                            <span className="flex items-center">
                              <MapPin className="w-3 h-3 mr-1" />
                              Lat: {parada.latitude?.toFixed(6)}
                            </span>
                            <span className="flex items-center">
                              <MapPin className="w-3 h-3 mr-1" />
                              Long: {parada.longitude?.toFixed(6)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removerParada(parada.id)}
                        className="p-2 text-red-500 hover:bg-red-100 rounded transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex space-x-3 pt-4 border-t-2 border-gray-300">
            <button
              type="button"
              onClick={limparFormulario}
              className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded hover:bg-gray-100 flex items-center space-x-1 font-bold"
            >
              <X className="w-4 h-4" />
              <span>Limpar</span>
            </button>
            <button
              type="submit"
              disabled={!onibus.rota || onibus.rota.length === 0}
              className="px-4 py-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded flex items-center space-x-1 flex-1 font-bold"
            >
              <Save className="w-4 h-4" />
              <span>Cadastrar Ônibus</span>
            </button>
          </div>
        </form>

        {mostrarSucesso && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white border-2 border-gray-300 rounded p-6 max-w-md w-full mx-4">
              <div className="text-center">
                <div className="w-14 h-14 bg-green-500 rounded flex items-center justify-center mx-auto mb-3">
                  <Bus className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Ônibus Cadastrado!</h3>
                <p className="text-sm text-gray-600">O ônibus foi adicionado com sucesso ao sistema.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CadastroOnibus;
