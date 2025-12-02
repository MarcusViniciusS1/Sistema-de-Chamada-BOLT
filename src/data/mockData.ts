import { Aluno, Onibus, Parada, Usuario } from '../types';

// 6 ônibus com rotas diferentes e dados brasileiros organizados
export const onibus: Onibus[] = [
  {
    id: 'onibus_esperanca',
    nome: 'Ônibus Esperança',
    motorista: 'José Silva',
    placa: 'ABC-1234',
    cor: 'Azul',
    rota: [
      {
        id: 'parada_centro',
        nome: 'Centro - Praça Principal',
        endereco: 'Praça Principal, Centro',
        latitude: -23.550520,
        longitude: -46.633308,
        alunosEsperados: 5,
        alunos: ['joao_001', 'maria_002', 'pedro_003', 'isabela_012', 'gustavo_013'],
        ordem: 1
      },
      {
        id: 'parada_jardim',
        nome: 'Jardim das Flores',
        endereco: 'Av. das Flores, 100',
        latitude: -23.551234,
        longitude: -46.634567,
        alunosEsperados: 4,
        alunos: ['ana_004', 'carlos_005', 'fernanda_014', 'lucas_015'],
        ordem: 2
      },
      {
        id: 'parada_vila',
        nome: 'Vila Nova',
        endereco: 'Rua Nova Esperança, 250',
        latitude: -23.552890,
        longitude: -46.635123,
        alunosEsperados: 3,
        alunos: ['lucia_006', 'jose_007', 'camila_016'],
        ordem: 3
      }
    ],
    quantidadeParadas: 3,
    capacidadeMaxima: 25,
    suporteDeficiencia: true,
    paradaAtual: 0
  },
  {
    id: 'onibus_alegria',
    nome: 'Ônibus Alegria',
    motorista: 'Maria Santos',
    placa: 'DEF-5678',
    cor: 'Verde',
    rota: [
      {
        id: 'parada_industrial',
        nome: 'Distrito Industrial',
        endereco: 'Av. Industrial, 300',
        latitude: -23.560123,
        longitude: -46.640456,
        alunosEsperados: 4,
        alunos: ['paula_008', 'marcos_009', 'bruna_017', 'thiago_018'],
        ordem: 1
      },
      {
        id: 'parada_progresso',
        nome: 'Bairro Progresso',
        endereco: 'Rua Progresso, 450',
        latitude: -23.561890,
        longitude: -46.641234,
        alunosEsperados: 3,
        alunos: ['rafael_010', 'julia_011', 'diego_019'],
        ordem: 2
      }
    ],
    quantidadeParadas: 2,
    capacidadeMaxima: 30,
    suporteDeficiencia: true,
    paradaAtual: 0
  },
  {
    id: 'onibus_amizade',
    nome: 'Ônibus Amizade',
    motorista: 'Roberto Almeida',
    placa: 'GHI-9012',
    cor: 'Amarelo',
    rota: [
      {
        id: 'parada_santa_rita',
        nome: 'Santa Rita',
        endereco: 'Rua Santa Rita, 500',
        latitude: -23.565000,
        longitude: -46.645000,
        alunosEsperados: 4,
        alunos: ['beatriz_020', 'henrique_021', 'larissa_022', 'mateus_023'],
        ordem: 1
      },
      {
        id: 'parada_alto_da_serra',
        nome: 'Alto da Serra',
        endereco: 'Estrada da Serra, 800',
        latitude: -23.570000,
        longitude: -46.650000,
        alunosEsperados: 3,
        alunos: ['amanda_024', 'felipe_025', 'natalia_026'],
        ordem: 2
      }
    ],
    quantidadeParadas: 2,
    capacidadeMaxima: 28,
    suporteDeficiencia: true,
    paradaAtual: 0
  },
  {
    id: 'onibus_sol',
    nome: 'Ônibus Sol',
    motorista: 'Sandra Oliveira',
    placa: 'JKL-3456',
    cor: 'Laranja',
    rota: [
      {
        id: 'parada_bela_vista',
        nome: 'Bela Vista',
        endereco: 'Av. Bela Vista, 200',
        latitude: -23.548000,
        longitude: -46.638000,
        alunosEsperados: 5,
        alunos: ['gabriel_027', 'vitoria_028', 'nicolas_029', 'leticia_030', 'leonardo_031'],
        ordem: 1
      },
      {
        id: 'parada_parque_verde',
        nome: 'Parque Verde',
        endereco: 'Rua do Parque, 150',
        latitude: -23.555000,
        longitude: -46.642000,
        alunosEsperados: 3,
        alunos: ['alice_032', 'eduardo_033', 'giovanna_034'],
        ordem: 2
      }
    ],
    quantidadeParadas: 2,
    capacidadeMaxima: 32,
    suporteDeficiencia: true,
    paradaAtual: 0
  },
  {
    id: 'onibus_harmonia',
    nome: 'Ônibus Harmonia',
    motorista: 'Carlos Mendes',
    placa: 'MNO-7890',
    cor: 'Vermelho',
    rota: [
      {
        id: 'parada_jardim_america',
        nome: 'Jardim América',
        endereco: 'Rua América, 350',
        latitude: -23.558000,
        longitude: -46.647000,
        alunosEsperados: 4,
        alunos: ['marina_035', 'rodrigo_036', 'sofia_037', 'bruno_038'],
        ordem: 1
      },
      {
        id: 'parada_bosque_sul',
        nome: 'Bosque Sul',
        endereco: 'Av. Bosque, 600',
        latitude: -23.563000,
        longitude: -46.652000,
        alunosEsperados: 3,
        alunos: ['carolina_039', 'vinicius_040', 'manuela_041'],
        ordem: 2
      },
      {
        id: 'parada_campo_belo',
        nome: 'Campo Belo',
        endereco: 'Rua Campo Belo, 420',
        latitude: -23.568000,
        longitude: -46.655000,
        alunosEsperados: 2,
        alunos: ['heitor_042', 'isabelly_043'],
        ordem: 3
      }
    ],
    quantidadeParadas: 3,
    capacidadeMaxima: 26,
    suporteDeficiencia: true,
    paradaAtual: 0
  },
  {
    id: 'onibus_paz',
    nome: 'Ônibus Paz',
    motorista: 'Fernanda Costa',
    placa: 'PQR-2468',
    cor: 'Branco',
    rota: [
      {
        id: 'parada_vila_mariana',
        nome: 'Vila Mariana',
        endereco: 'Av. Vila Mariana, 700',
        latitude: -23.572000,
        longitude: -46.660000,
        alunosEsperados: 4,
        alunos: ['arthur_044', 'valentina_045', 'caio_046', 'lorena_047'],
        ordem: 1
      },
      {
        id: 'parada_jardim_paulista',
        nome: 'Jardim Paulista',
        endereco: 'Rua Paulista, 900',
        latitude: -23.575000,
        longitude: -46.665000,
        alunosEsperados: 3,
        alunos: ['davi_048', 'melissa_049', 'enzo_050'],
        ordem: 2
      }
    ],
    quantidadeParadas: 2,
    capacidadeMaxima: 30,
    suporteDeficiencia: true,
    paradaAtual: 0
  }
];

export const paradas: Parada[] = [
  { id: 'parada_centro', nome: 'Centro - Praça Principal', endereco: 'Praça Principal, Centro', latitude: -23.550520, longitude: -46.633308, alunosEsperados: 5, alunos: ['joao_001', 'maria_002', 'pedro_003', 'isabela_012', 'gustavo_013'], ordem: 1 },
  { id: 'parada_jardim', nome: 'Jardim das Flores', endereco: 'Av. das Flores, 100', latitude: -23.551234, longitude: -46.634567, alunosEsperados: 4, alunos: ['ana_004', 'carlos_005', 'fernanda_014', 'lucas_015'], ordem: 2 },
  { id: 'parada_vila', nome: 'Vila Nova', endereco: 'Rua Nova Esperança, 250', latitude: -23.552890, longitude: -46.635123, alunosEsperados: 3, alunos: ['lucia_006', 'jose_007', 'camila_016'], ordem: 3 },
  { id: 'parada_industrial', nome: 'Distrito Industrial', endereco: 'Av. Industrial, 300', latitude: -23.560123, longitude: -46.640456, alunosEsperados: 4, alunos: ['paula_008', 'marcos_009', 'bruna_017', 'thiago_018'], ordem: 1 },
  { id: 'parada_progresso', nome: 'Bairro Progresso', endereco: 'Rua Progresso, 450', latitude: -23.561890, longitude: -46.641234, alunosEsperados: 3, alunos: ['rafael_010', 'julia_011', 'diego_019'], ordem: 2 },
  { id: 'parada_santa_rita', nome: 'Santa Rita', endereco: 'Rua Santa Rita, 500', latitude: -23.565000, longitude: -46.645000, alunosEsperados: 4, alunos: ['beatriz_020', 'henrique_021', 'larissa_022', 'mateus_023'], ordem: 1 },
  { id: 'parada_alto_da_serra', nome: 'Alto da Serra', endereco: 'Estrada da Serra, 800', latitude: -23.570000, longitude: -46.650000, alunosEsperados: 3, alunos: ['amanda_024', 'felipe_025', 'natalia_026'], ordem: 2 },
  { id: 'parada_bela_vista', nome: 'Bela Vista', endereco: 'Av. Bela Vista, 200', latitude: -23.548000, longitude: -46.638000, alunosEsperados: 5, alunos: ['gabriel_027', 'vitoria_028', 'nicolas_029', 'leticia_030', 'leonardo_031'], ordem: 1 },
  { id: 'parada_parque_verde', nome: 'Parque Verde', endereco: 'Rua do Parque, 150', latitude: -23.555000, longitude: -46.642000, alunosEsperados: 3, alunos: ['alice_032', 'eduardo_033', 'giovanna_034'], ordem: 2 },
  { id: 'parada_jardim_america', nome: 'Jardim América', endereco: 'Rua América, 350', latitude: -23.558000, longitude: -46.647000, alunosEsperados: 4, alunos: ['marina_035', 'rodrigo_036', 'sofia_037', 'bruno_038'], ordem: 1 },
  { id: 'parada_bosque_sul', nome: 'Bosque Sul', endereco: 'Av. Bosque, 600', latitude: -23.563000, longitude: -46.652000, alunosEsperados: 3, alunos: ['carolina_039', 'vinicius_040', 'manuela_041'], ordem: 2 },
  { id: 'parada_campo_belo', nome: 'Campo Belo', endereco: 'Rua Campo Belo, 420', latitude: -23.568000, longitude: -46.655000, alunosEsperados: 2, alunos: ['heitor_042', 'isabelly_043'], ordem: 3 },
  { id: 'parada_vila_mariana', nome: 'Vila Mariana', endereco: 'Av. Vila Mariana, 700', latitude: -23.572000, longitude: -46.660000, alunosEsperados: 4, alunos: ['arthur_044', 'valentina_045', 'caio_046', 'lorena_047'], ordem: 1 },
  { id: 'parada_jardim_paulista', nome: 'Jardim Paulista', endereco: 'Rua Paulista, 900', latitude: -23.575000, longitude: -46.665000, alunosEsperados: 3, alunos: ['davi_048', 'melissa_049', 'enzo_050'], ordem: 2 }
];

export const alunos: Aluno[] = [
  { id: 'joao_001', nomeCompleto: 'João Pedro Silva', sexo: 'masculino', idade: 8, paradaId: 'parada_centro', enderecoResidencial: 'Rua das Flores, 123, Centro', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'maria_002', nomeCompleto: 'Maria Clara Santos', sexo: 'feminino', idade: 10, paradaId: 'parada_centro', enderecoResidencial: 'Av. Brasil, 456, Centro', tipoAlimentar: 'vegetariano', alergia: 'Lactose', statusEmbarque: 'aguardando' },
  { id: 'pedro_003', nomeCompleto: 'Pedro Henrique Costa', sexo: 'masculino', idade: 12, paradaId: 'parada_centro', enderecoResidencial: 'Rua Central, 789, Centro', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'ana_004', nomeCompleto: 'Ana Beatriz Lima', sexo: 'feminino', idade: 9, paradaId: 'parada_jardim', enderecoResidencial: 'Av. das Flores, 321, Jardim', tipoAlimentar: 'diabetico', statusEmbarque: 'aguardando' },
  { id: 'carlos_005', nomeCompleto: 'Carlos Eduardo Oliveira', sexo: 'masculino', idade: 15, paradaId: 'parada_jardim', enderecoResidencial: 'Rua do Sol, 654, Jardim', tipoAlimentar: 'sem_restricao', deficiencia: 'Cadeirante', statusEmbarque: 'aguardando' },
  { id: 'lucia_006', nomeCompleto: 'Lúcia Fernanda Alves', sexo: 'feminino', idade: 11, paradaId: 'parada_vila', enderecoResidencial: 'Rua Nova, 987, Vila Nova', tipoAlimentar: 'vegetariano', statusEmbarque: 'aguardando' },
  { id: 'jose_007', nomeCompleto: 'José Carlos Pereira', sexo: 'masculino', idade: 13, paradaId: 'parada_vila', enderecoResidencial: 'Av. Esperança, 147, Vila Nova', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'paula_008', nomeCompleto: 'Paula Regina Souza', sexo: 'feminino', idade: 14, paradaId: 'parada_industrial', enderecoResidencial: 'Rua Industrial, 258, Distrito Industrial', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'marcos_009', nomeCompleto: 'Marcos Vinicius Castro', sexo: 'masculino', idade: 10, paradaId: 'parada_industrial', enderecoResidencial: 'Av. Operária, 369, Distrito Industrial', tipoAlimentar: 'diabetico', statusEmbarque: 'aguardando' },
  { id: 'rafael_010', nomeCompleto: 'Rafael Antonio Dias', sexo: 'masculino', idade: 12, paradaId: 'parada_progresso', enderecoResidencial: 'Rua Progresso, 741, Bairro Progresso', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'julia_011', nomeCompleto: 'Júlia Beatriz Ferreira', sexo: 'feminino', idade: 8, paradaId: 'parada_progresso', enderecoResidencial: 'Av. Futuro, 852, Bairro Progresso', tipoAlimentar: 'vegetariano', alergia: 'Glúten', statusEmbarque: 'aguardando' },
  { id: 'isabela_012', nomeCompleto: 'Isabela Cristina Rocha', sexo: 'feminino', idade: 7, paradaId: 'parada_centro', enderecoResidencial: 'Rua das Palmeiras, 234, Centro', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'gustavo_013', nomeCompleto: 'Gustavo Henrique Martins', sexo: 'masculino', idade: 9, paradaId: 'parada_centro', enderecoResidencial: 'Av. Principal, 567, Centro', tipoAlimentar: 'pastoso', statusEmbarque: 'aguardando' },
  { id: 'fernanda_014', nomeCompleto: 'Fernanda Souza Lima', sexo: 'feminino', idade: 11, paradaId: 'parada_jardim', enderecoResidencial: 'Rua Jardim, 890, Jardim das Flores', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'lucas_015', nomeCompleto: 'Lucas Gabriel Ferreira', sexo: 'masculino', idade: 14, paradaId: 'parada_jardim', enderecoResidencial: 'Av. das Rosas, 432, Jardim', tipoAlimentar: 'diabetico', alergia: 'Amendoim', statusEmbarque: 'aguardando' },
  { id: 'camila_016', nomeCompleto: 'Camila Rodrigues Santos', sexo: 'feminino', idade: 10, paradaId: 'parada_vila', enderecoResidencial: 'Rua Vila, 123, Vila Nova', tipoAlimentar: 'vegetariano', statusEmbarque: 'aguardando' },
  { id: 'bruna_017', nomeCompleto: 'Bruna Almeida Costa', sexo: 'feminino', idade: 13, paradaId: 'parada_industrial', enderecoResidencial: 'Rua Operária, 567, Distrito Industrial', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'thiago_018', nomeCompleto: 'Thiago Silva Oliveira', sexo: 'masculino', idade: 11, paradaId: 'parada_industrial', enderecoResidencial: 'Av. das Indústrias, 890, Distrito Industrial', tipoAlimentar: 'sem_restricao', deficiencia: 'Autismo', statusEmbarque: 'aguardando' },
  { id: 'diego_019', nomeCompleto: 'Diego Fernando Pereira', sexo: 'masculino', idade: 15, paradaId: 'parada_progresso', enderecoResidencial: 'Rua Futuro, 234, Bairro Progresso', tipoAlimentar: 'pastoso', statusEmbarque: 'aguardando' },
  { id: 'beatriz_020', nomeCompleto: 'Beatriz Helena Costa', sexo: 'feminino', idade: 8, paradaId: 'parada_santa_rita', enderecoResidencial: 'Rua Santa Rita, 111, Santa Rita', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'henrique_021', nomeCompleto: 'Henrique Augusto Lima', sexo: 'masculino', idade: 12, paradaId: 'parada_santa_rita', enderecoResidencial: 'Av. Santa Rita, 222, Santa Rita', tipoAlimentar: 'diabetico', statusEmbarque: 'aguardando' },
  { id: 'larissa_022', nomeCompleto: 'Larissa Beatriz Souza', sexo: 'feminino', idade: 9, paradaId: 'parada_santa_rita', enderecoResidencial: 'Rua das Acácias, 333, Santa Rita', tipoAlimentar: 'vegetariano', alergia: 'Soja', statusEmbarque: 'aguardando' },
  { id: 'mateus_023', nomeCompleto: 'Mateus Fernando Silva', sexo: 'masculino', idade: 14, paradaId: 'parada_santa_rita', enderecoResidencial: 'Av. Central, 444, Santa Rita', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'amanda_024', nomeCompleto: 'Amanda Cristina Alves', sexo: 'feminino', idade: 10, paradaId: 'parada_alto_da_serra', enderecoResidencial: 'Estrada da Serra, 555, Alto da Serra', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'felipe_025', nomeCompleto: 'Felipe Eduardo Santos', sexo: 'masculino', idade: 13, paradaId: 'parada_alto_da_serra', enderecoResidencial: 'Rua das Montanhas, 666, Alto da Serra', tipoAlimentar: 'pastoso', statusEmbarque: 'aguardando' },
  { id: 'natalia_026', nomeCompleto: 'Natália Fernanda Costa', sexo: 'feminino', idade: 11, paradaId: 'parada_alto_da_serra', enderecoResidencial: 'Av. Serra Verde, 777, Alto da Serra', tipoAlimentar: 'vegetariano', statusEmbarque: 'aguardando' },
  { id: 'gabriel_027', nomeCompleto: 'Gabriel Lucas Oliveira', sexo: 'masculino', idade: 7, paradaId: 'parada_bela_vista', enderecoResidencial: 'Av. Bela Vista, 100, Bela Vista', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'vitoria_028', nomeCompleto: 'Vitória Maria Santos', sexo: 'feminino', idade: 9, paradaId: 'parada_bela_vista', enderecoResidencial: 'Rua Panorama, 200, Bela Vista', tipoAlimentar: 'diabetico', statusEmbarque: 'aguardando' },
  { id: 'nicolas_029', nomeCompleto: 'Nicolas Rafael Silva', sexo: 'masculino', idade: 12, paradaId: 'parada_bela_vista', enderecoResidencial: 'Av. Vista Alegre, 300, Bela Vista', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'leticia_030', nomeCompleto: 'Letícia Aparecida Lima', sexo: 'feminino', idade: 8, paradaId: 'parada_bela_vista', enderecoResidencial: 'Rua do Mirante, 400, Bela Vista', tipoAlimentar: 'vegetariano', alergia: 'Ovos', statusEmbarque: 'aguardando' },
  { id: 'leonardo_031', nomeCompleto: 'Leonardo Augusto Costa', sexo: 'masculino', idade: 14, paradaId: 'parada_bela_vista', enderecoResidencial: 'Av. Alto da Vista, 500, Bela Vista', tipoAlimentar: 'sem_restricao', deficiencia: 'Baixa Visão', statusEmbarque: 'aguardando' },
  { id: 'alice_032', nomeCompleto: 'Alice Carolina Souza', sexo: 'feminino', idade: 10, paradaId: 'parada_parque_verde', enderecoResidencial: 'Rua do Parque, 100, Parque Verde', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'eduardo_033', nomeCompleto: 'Eduardo Henrique Alves', sexo: 'masculino', idade: 11, paradaId: 'parada_parque_verde', enderecoResidencial: 'Av. Verde, 200, Parque Verde', tipoAlimentar: 'pastoso', statusEmbarque: 'aguardando' },
  { id: 'giovanna_034', nomeCompleto: 'Giovanna Beatriz Lima', sexo: 'feminino', idade: 13, paradaId: 'parada_parque_verde', enderecoResidencial: 'Rua das Árvores, 300, Parque Verde', tipoAlimentar: 'vegetariano', statusEmbarque: 'aguardando' },
  { id: 'marina_035', nomeCompleto: 'Marina Cristina Santos', sexo: 'feminino', idade: 9, paradaId: 'parada_jardim_america', enderecoResidencial: 'Rua América, 111, Jardim América', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'rodrigo_036', nomeCompleto: 'Rodrigo Felipe Oliveira', sexo: 'masculino', idade: 12, paradaId: 'parada_jardim_america', enderecoResidencial: 'Av. Américas, 222, Jardim América', tipoAlimentar: 'diabetico', statusEmbarque: 'aguardando' },
  { id: 'sofia_037', nomeCompleto: 'Sofia Helena Costa', sexo: 'feminino', idade: 8, paradaId: 'parada_jardim_america', enderecoResidencial: 'Rua do Jardim, 333, Jardim América', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'bruno_038', nomeCompleto: 'Bruno Gabriel Silva', sexo: 'masculino', idade: 15, paradaId: 'parada_jardim_america', enderecoResidencial: 'Av. Central, 444, Jardim América', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'carolina_039', nomeCompleto: 'Carolina Fernanda Alves', sexo: 'feminino', idade: 10, paradaId: 'parada_bosque_sul', enderecoResidencial: 'Av. Bosque, 100, Bosque Sul', tipoAlimentar: 'vegetariano', alergia: 'Frutos do Mar', statusEmbarque: 'aguardando' },
  { id: 'vinicius_040', nomeCompleto: 'Vinícius Eduardo Santos', sexo: 'masculino', idade: 14, paradaId: 'parada_bosque_sul', enderecoResidencial: 'Rua das Matas, 200, Bosque Sul', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'manuela_041', nomeCompleto: 'Manuela Beatriz Lima', sexo: 'feminino', idade: 11, paradaId: 'parada_bosque_sul', enderecoResidencial: 'Av. Verde Sul, 300, Bosque Sul', tipoAlimentar: 'pastoso', statusEmbarque: 'aguardando' },
  { id: 'heitor_042', nomeCompleto: 'Heitor Augusto Costa', sexo: 'masculino', idade: 13, paradaId: 'parada_campo_belo', enderecoResidencial: 'Rua Campo Belo, 111, Campo Belo', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'isabelly_043', nomeCompleto: 'Isabelly Carolina Souza', sexo: 'feminino', idade: 9, paradaId: 'parada_campo_belo', enderecoResidencial: 'Av. do Campo, 222, Campo Belo', tipoAlimentar: 'diabetico', statusEmbarque: 'aguardando' },
  { id: 'arthur_044', nomeCompleto: 'Arthur Gabriel Oliveira', sexo: 'masculino', idade: 12, paradaId: 'parada_vila_mariana', enderecoResidencial: 'Av. Vila Mariana, 100, Vila Mariana', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'valentina_045', nomeCompleto: 'Valentina Maria Silva', sexo: 'feminino', idade: 8, paradaId: 'parada_vila_mariana', enderecoResidencial: 'Rua Mariana, 200, Vila Mariana', tipoAlimentar: 'vegetariano', statusEmbarque: 'aguardando' },
  { id: 'caio_046', nomeCompleto: 'Caio Fernando Santos', sexo: 'masculino', idade: 15, paradaId: 'parada_vila_mariana', enderecoResidencial: 'Av. Central, 300, Vila Mariana', tipoAlimentar: 'sem_restricao', deficiencia: 'Síndrome de Down', statusEmbarque: 'aguardando' },
  { id: 'lorena_047', nomeCompleto: 'Lorena Cristina Alves', sexo: 'feminino', idade: 10, paradaId: 'parada_vila_mariana', enderecoResidencial: 'Rua das Flores, 400, Vila Mariana', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' },
  { id: 'davi_048', nomeCompleto: 'Davi Lucas Lima', sexo: 'masculino', idade: 11, paradaId: 'parada_jardim_paulista', enderecoResidencial: 'Rua Paulista, 100, Jardim Paulista', tipoAlimentar: 'pastoso', statusEmbarque: 'aguardando' },
  { id: 'melissa_049', nomeCompleto: 'Melissa Helena Costa', sexo: 'feminino', idade: 14, paradaId: 'parada_jardim_paulista', enderecoResidencial: 'Av. Paulista, 200, Jardim Paulista', tipoAlimentar: 'vegetariano', alergia: 'Leite', statusEmbarque: 'aguardando' },
  { id: 'enzo_050', nomeCompleto: 'Enzo Gabriel Souza', sexo: 'masculino', idade: 9, paradaId: 'parada_jardim_paulista', enderecoResidencial: 'Rua do Jardim, 300, Jardim Paulista', tipoAlimentar: 'sem_restricao', statusEmbarque: 'aguardando' }
];

export const usuarios: Usuario[] = [
  { id: 'adm', nome: 'Usuário Administrador', idade: 35, sexo: 'feminino', cargo: 'admin' },
  { id: 'cood', nome: 'Lúcia Santos', idade: 28, sexo: 'feminino', cargo: 'coordenadora', onibusId: 'onibus_esperanca' },
  { id: 'cood2', nome: 'Carla Silva', idade: 32, sexo: 'feminino', cargo: 'coordenadora', onibusId: 'onibus_alegria' },
  { id: 'cood3', nome: 'Patricia Mendes', idade: 30, sexo: 'feminino', cargo: 'coordenadora', onibusId: 'onibus_amizade' },
  { id: 'cood4', nome: 'Juliana Costa', idade: 29, sexo: 'feminino', cargo: 'coordenadora', onibusId: 'onibus_sol' },
  { id: 'cood5', nome: 'Renata Oliveira', idade: 33, sexo: 'feminino', cargo: 'coordenadora', onibusId: 'onibus_harmonia' },
  { id: 'cood6', nome: 'Tatiana Alves', idade: 31, sexo: 'feminino', cargo: 'coordenadora', onibusId: 'onibus_paz' },
  { id: 'ref', nome: 'Refeitório', idade: 45, sexo: 'feminino', cargo: 'refeitorio' },
  { id: 'port', nome: 'Portaria', idade: 50, sexo: 'masculino', cargo: 'coordenador_porta' }
];