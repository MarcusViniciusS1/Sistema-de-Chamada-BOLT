import React, { useState, useMemo } from 'react';
import { ChefHat, Users, AlertTriangle, Filter } from 'lucide-react';
import { alunos } from '../data/mockData';

const ModuloRefeitorio: React.FC = () => {
  const [filtroTipoAlimentar, setFiltroTipoAlimentar] = useState('todos');

  const alunosPresentes = useMemo(() => {
    return alunos.filter(a => a.statusEmbarque === 'embarcou');
  }, []);

  const resumoAlimentar = useMemo(() => {
    const resumo = {
      sem_restricao: 0,
      vegetariano: 0,
      diabetico: 0,
      pastoso: 0,
      outro: 0,
      total: 0
    };

    alunosPresentes.forEach(aluno => {
      resumo[aluno.tipoAlimentar]++;
      resumo.total++;
    });

    return resumo;
  }, [alunosPresentes]);

  const alunosFiltrados = useMemo(() => {
    if (filtroTipoAlimentar === 'todos') {
      return alunosPresentes;
    }
    return alunosPresentes.filter(a => a.tipoAlimentar === filtroTipoAlimentar);
  }, [alunosPresentes, filtroTipoAlimentar]);

  const alunosComRestricoes = useMemo(() => {
    return alunosPresentes.filter(a => a.alergia || a.deficiencia);
  }, [alunosPresentes]);

  return (
    <div className="max-w-6xl mx-auto space-y-4">
      <div className="bg-white border-2 border-gray-300 rounded p-4">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-orange-500 rounded">
            <ChefHat className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">Módulo Refeitório</h1>
            <p className="text-sm text-gray-600">Controle alimentar dos alunos presentes</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
        <div className="bg-white border-2 border-gray-300 rounded p-4 text-center">
          <Users className="w-6 h-6 text-blue-600 mx-auto mb-1" />
          <p className="text-2xl font-bold text-blue-600">{resumoAlimentar.total}</p>
          <p className="text-xs text-gray-800 font-bold">Total Presentes</p>
        </div>

        <div className="bg-white border-2 border-gray-300 rounded p-4 text-center">
          <div className="w-6 h-6 bg-green-100 rounded-full mx-auto mb-1 flex items-center justify-center">
            <span className="text-green-600 font-bold text-xs">SR</span>
          </div>
          <p className="text-2xl font-bold text-green-600">{resumoAlimentar.sem_restricao}</p>
          <p className="text-xs text-gray-800 font-bold">Sem restrição</p>
        </div>

        <div className="bg-white border-2 border-gray-300 rounded p-4 text-center">
          <div className="w-6 h-6 bg-emerald-100 rounded-full mx-auto mb-1 flex items-center justify-center">
            <span className="text-emerald-600 font-bold text-xs">V</span>
          </div>
          <p className="text-2xl font-bold text-emerald-600">{resumoAlimentar.vegetariano}</p>
          <p className="text-xs text-gray-800 font-bold">Vegetariano</p>
        </div>

        <div className="bg-white border-2 border-gray-300 rounded p-4 text-center">
          <div className="w-6 h-6 bg-red-100 rounded-full mx-auto mb-1 flex items-center justify-center">
            <span className="text-red-600 font-bold text-xs">D</span>
          </div>
          <p className="text-2xl font-bold text-red-600">{resumoAlimentar.diabetico}</p>
          <p className="text-xs text-gray-800 font-bold">Diabético</p>
        </div>

        <div className="bg-white border-2 border-gray-300 rounded p-4 text-center">
          <div className="w-6 h-6 bg-purple-100 rounded-full mx-auto mb-1 flex items-center justify-center">
            <span className="text-purple-600 font-bold text-xs">P</span>
          </div>
          <p className="text-2xl font-bold text-purple-600">{resumoAlimentar.pastoso}</p>
          <p className="text-xs text-gray-800 font-bold">Pastoso</p>
        </div>

        <div className="bg-white border-2 border-gray-300 rounded p-4 text-center">
          <AlertTriangle className="w-6 h-6 text-yellow-600 mx-auto mb-1" />
          <p className="text-2xl font-bold text-yellow-600">{alunosComRestricoes.length}</p>
          <p className="text-xs text-gray-800 font-bold">Com Restrições</p>
        </div>
      </div>

      <div className="bg-white border-2 border-gray-300 rounded p-4">
        <div className="flex items-center space-x-2 mb-3">
          <Filter className="w-5 h-5 text-gray-600" />
          <h2 className="text-base font-bold text-gray-800">Filtrar por Tipo Alimentar</h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFiltroTipoAlimentar('todos')}
            className={`px-4 py-2 rounded transition-colors font-bold text-sm ${
              filtroTipoAlimentar === 'todos'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 border-2 border-gray-300 hover:bg-gray-200'
            }`}
          >
            Todos ({resumoAlimentar.total})
          </button>
          <button
            onClick={() => setFiltroTipoAlimentar('sem_restricao')}
            className={`px-4 py-2 rounded transition-colors font-bold text-sm ${
              filtroTipoAlimentar === 'sem_restricao'
                ? 'bg-green-500 text-white'
                : 'bg-gray-100 text-gray-700 border-2 border-gray-300 hover:bg-gray-200'
            }`}
          >
            Sem restrição ({resumoAlimentar.sem_restricao})
          </button>
          <button
            onClick={() => setFiltroTipoAlimentar('vegetariano')}
            className={`px-4 py-2 rounded transition-colors font-bold text-sm ${
              filtroTipoAlimentar === 'vegetariano'
                ? 'bg-emerald-500 text-white'
                : 'bg-gray-100 text-gray-700 border-2 border-gray-300 hover:bg-gray-200'
            }`}
          >
            Vegetariano ({resumoAlimentar.vegetariano})
          </button>
          <button
            onClick={() => setFiltroTipoAlimentar('diabetico')}
            className={`px-4 py-2 rounded transition-colors font-bold text-sm ${
              filtroTipoAlimentar === 'diabetico'
                ? 'bg-red-500 text-white'
                : 'bg-gray-100 text-gray-700 border-2 border-gray-300 hover:bg-gray-200'
            }`}
          >
            Diabético ({resumoAlimentar.diabetico})
          </button>
          <button
            onClick={() => setFiltroTipoAlimentar('pastoso')}
            className={`px-4 py-2 rounded transition-colors font-bold text-sm ${
              filtroTipoAlimentar === 'pastoso'
                ? 'bg-purple-500 text-white'
                : 'bg-gray-100 text-gray-700 border-2 border-gray-300 hover:bg-gray-200'
            }`}
          >
            Pastoso ({resumoAlimentar.pastoso})
          </button>
        </div>
      </div>

      <div className="bg-white border-2 border-gray-300 rounded p-4">
        <h2 className="text-base font-bold text-gray-800 mb-3">
          Lista de Alunos Presentes
          {filtroTipoAlimentar !== 'todos' && ` - ${filtroTipoAlimentar.charAt(0).toUpperCase() + filtroTipoAlimentar.slice(1)}`}
          <span className="text-gray-600"> ({alunosFiltrados.length})</span>
        </h2>

        {alunosFiltrados.length === 0 ? (
          <p className="text-gray-600 text-center py-6 text-sm">
            Nenhum aluno presente com este filtro.
          </p>
        ) : (
          <div className="grid gap-2">
            {alunosFiltrados.map(aluno => (
              <div
                key={aluno.id}
                className={`p-3 rounded border-2 ${
                  aluno.tipoAlimentar === 'sem_restricao' ? 'border-green-300 bg-green-50' :
                  aluno.tipoAlimentar === 'vegetariano' ? 'border-emerald-300 bg-emerald-50' :
                  aluno.tipoAlimentar === 'diabetico' ? 'border-red-300 bg-red-50' :
                  aluno.tipoAlimentar === 'pastoso' ? 'border-purple-300 bg-purple-50' :
                  'border-gray-300 bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-bold text-gray-800 text-sm">{aluno.nomeCompleto}</h3>
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        aluno.tipoAlimentar === 'sem_restricao' ? 'bg-green-100 text-green-700 border border-green-300' :
                        aluno.tipoAlimentar === 'vegetariano' ? 'bg-emerald-100 text-emerald-700 border border-emerald-300' :
                        aluno.tipoAlimentar === 'diabetico' ? 'bg-red-100 text-red-700 border border-red-300' :
                        aluno.tipoAlimentar === 'pastoso' ? 'bg-purple-100 text-purple-700 border border-purple-300' :
                        'bg-gray-100 text-gray-700 border border-gray-300'
                      }`}>
                        {aluno.tipoAlimentar === 'sem_restricao' ? 'Sem restrição' : aluno.tipoAlimentar.charAt(0).toUpperCase() + aluno.tipoAlimentar.slice(1)}
                      </span>
                    </div>

                    <div className="flex items-center space-x-3 mt-1">
                      <span className="text-xs text-gray-800 font-medium">
                        {aluno.sexo === 'masculino' ? 'M' : 'F'} • {aluno.idade} anos
                      </span>

                      {aluno.alergia && (
                        <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded border border-orange-300">
                          Alergia: {aluno.alergia}
                        </span>
                      )}

                      {aluno.deficiencia && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded border border-blue-300">
                          {aluno.deficiencia}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {alunosComRestricoes.length > 0 && (
        <div className="bg-white border-2 border-gray-300 rounded p-4">
          <div className="flex items-center space-x-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
            <h2 className="text-base font-bold text-gray-800">
              Atenção Especial ({alunosComRestricoes.length} alunos)
            </h2>
          </div>

          <div className="bg-yellow-50 border-2 border-yellow-300 rounded p-3">
            <p className="text-yellow-800 font-bold mb-2 text-sm">
              Alunos que requerem cuidados especiais na alimentação:
            </p>

            <div className="space-y-2">
              {alunosComRestricoes.map(aluno => (
                <div key={aluno.id} className="flex items-center justify-between p-2 bg-white border-2 border-gray-300 rounded">
                  <span className="font-bold text-gray-800 text-sm">{aluno.nomeCompleto}</span>
                  <div className="flex space-x-2">
                    {aluno.alergia && (
                      <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded border border-orange-300">
                        Alergia: {aluno.alergia}
                      </span>
                    )}
                    {aluno.deficiencia && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded border border-blue-300">
                        {aluno.deficiencia}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModuloRefeitorio;