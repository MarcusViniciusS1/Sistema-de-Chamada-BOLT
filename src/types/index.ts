// Tipos e interfaces do sistema
export interface Aluno {
  id: string; // ex: "maria_silva_001"
  nomeCompleto: string;
  sexo: 'masculino' | 'feminino';
  idade: number;
  paradaId: string;
  enderecoResidencial: string;
  tipoAlimentar: 'sem_restricao' | 'vegetariano' | 'diabetico' | 'pastoso' | 'outro';
  alergia?: string;
  deficiencia?: string;
  statusEmbarque: 'aguardando' | 'embarcou' | 'faltou' | 'fora_padrao';
}

export interface Parada {
  id: string; // ex: "parada_centro_01"
  nome: string;
  alunosEsperados: number;
  alunos: string[]; // IDs dos alunos
  endereco: string;
  ordem: number;
  latitude?: number;
  longitude?: number;
}

export interface Onibus {
  id: string; // ex: "onibus_azul_01"
  nome: string;
  motorista: string;
  placa: string;
  cor: string;
  rota: Parada[];
  quantidadeParadas: number;
  capacidadeMaxima: number;
  suporteDeficiencia: boolean;
  paradaAtual: number;
}

export interface Usuario {
  id: string;
  nome: string;
  idade: number;
  sexo: 'masculino' | 'feminino';
  cargo: 'admin' | 'coordenadora' | 'refeitorio' | 'coordenador_porta';
  onibusId?: string; // para monitoras
}

export interface RegistroEmbarque {
  id: string;
  alunoId: string;
  onibusId: string;
  paradaId: string;
  status: 'embarcou' | 'faltou' | 'fora_padrao';
  timestamp: Date;
  motivo?: string;
  monitoraId: string;
}