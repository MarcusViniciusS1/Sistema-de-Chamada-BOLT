import React, { useState } from 'react';
import { UserPlus, Save, X } from 'lucide-react';
import { Aluno } from '../types';
import { paradas } from '../data/mockData';

const CadastroAluno: React.FC = () => {
  const [aluno, setAluno] = useState<Partial<Aluno>>({
    id: '',
    nomeCompleto: '',
    sexo: 'masculino',
    idade: 6,
    paradaId: '',
    enderecoResidencial: '',
    tipoAlimentar: 'sem_restricao',
    alergia: '',
    deficiencia: '',
    statusEmbarque: 'aguardando'
  });

  const [mostrarSucesso, setMostrarSucesso] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const novoAluno: Aluno = {
      ...aluno as Aluno
    };

    console.log('Novo aluno cadastrado:', novoAluno);
    setMostrarSucesso(true);
    
    setTimeout(() => {
      setMostrarSucesso(false);
      limparFormulario();
    }, 3000);
  };

  const limparFormulario = () => {
    setAluno({
      id: '',
      nomeCompleto: '',
      sexo: 'masculino',
      idade: 6,
      paradaId: '',
      enderecoResidencial: '',
      tipoAlimentar: 'sem_restricao',
      alergia: '',
      deficiencia: '',
      statusEmbarque: 'aguardando'
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white border-2 border-gray-300 rounded p-6">
        <div className="flex items-center space-x-2 mb-6">
          <div className="p-2 bg-blue-500 rounded">
            <UserPlus className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Cadastro de Aluno</h1>
            <p className="text-sm text-gray-600">Adicione um novo aluno ao sistema</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                ID do Aluno *
              </label>
              <input
                type="text"
                value={aluno.id}
                onChange={(e) => setAluno(prev => ({...prev, id: e.target.value}))}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                placeholder="Ex: joao_001"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Nome Completo *
              </label>
              <input
                type="text"
                value={aluno.nomeCompleto}
                onChange={(e) => setAluno(prev => ({...prev, nomeCompleto: e.target.value}))}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                placeholder="Digite o nome completo do aluno"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Sexo *
              </label>
              <select
                value={aluno.sexo}
                onChange={(e) => setAluno(prev => ({...prev, sexo: e.target.value as 'masculino' | 'feminino'}))}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                required
              >
                <option value="masculino">Masculino</option>
                <option value="feminino">Feminino</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Idade *
              </label>
              <input
                type="number"
                min="3"
                max="30"
                value={aluno.idade}
                onChange={(e) => setAluno(prev => ({...prev, idade: parseInt(e.target.value)}))}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Parada de Embarque *
              </label>
              <select
                value={aluno.paradaId}
                onChange={(e) => setAluno(prev => ({...prev, paradaId: e.target.value}))}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                required
              >
                <option value="">Selecione uma parada</option>
                {paradas.map(parada => (
                  <option key={parada.id} value={parada.id}>
                    {parada.nome} - {parada.endereco}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Tipo Alimentar *
              </label>
              <select
                value={aluno.tipoAlimentar}
                onChange={(e) => setAluno(prev => ({...prev, tipoAlimentar: e.target.value as any}))}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                required
              >
                <option value="sem_restricao">Sem restrição</option>
                <option value="vegetariano">Vegetariano</option>
                <option value="diabetico">Diabético</option>
                <option value="pastoso">Pastoso</option>
                <option value="outro">Outro</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Endereço Residencial *
              </label>
              <input
                type="text"
                value={aluno.enderecoResidencial}
                onChange={(e) => setAluno(prev => ({...prev, enderecoResidencial: e.target.value}))}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                placeholder="Rua, número, bairro, cidade"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Alergias (opcional)
              </label>
              <input
                type="text"
                value={aluno.alergia}
                onChange={(e) => setAluno(prev => ({...prev, alergia: e.target.value}))}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                placeholder="Ex: Lactose, Glúten, Amendoim"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Deficiência (opcional)
              </label>
              <input
                type="text"
                value={aluno.deficiencia}
                onChange={(e) => setAluno(prev => ({...prev, deficiencia: e.target.value}))}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                placeholder="Descreva se possui alguma deficiência"
              />
            </div>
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
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded flex items-center space-x-1 flex-1 font-bold"
            >
              <Save className="w-4 h-4" />
              <span>Cadastrar Aluno</span>
            </button>
          </div>
        </form>

        {/* Sucesso */}
        {mostrarSucesso && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white border-2 border-gray-300 rounded p-6 max-w-md w-full mx-4">
              <div className="text-center">
                <div className="w-14 h-14 bg-green-500 rounded flex items-center justify-center mx-auto mb-3">
                  <Save className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Aluno Cadastrado!</h3>
                <p className="text-sm text-gray-600">O aluno foi adicionado com sucesso ao sistema.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CadastroAluno;