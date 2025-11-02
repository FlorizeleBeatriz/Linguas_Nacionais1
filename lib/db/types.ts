// Tipos TypeScript baseados no schema Oracle

export interface LinguaNacional {
  ID_LINGUA: number
  NOME_OFICIAL: string
  REGIAO_ORIGEM: string
  NUMERO_FALANTES: number
  STATUS_VITALIDADE: string
  SIS_ESCR_DESN?: string
  MORFOLOGIA?: string
  SINTAXE?: string
  CLASS_LING?: string
  CORPO_LEXICAL?: string
  FONOLOGIA?: string
}

export interface VarianteDialetal {
  ID_VARIANTE: number
  NOME: string
  ID_LINGUA: number
}

export interface ComunidadeLing {
  ID_COMUNIDADE: number
  ID_LINGUA: number
  LOC_GEOGRAFICA: string
  POPULACAO: number
  CONTEXTO_USO?: string
  TRADICOES_ORAIS?: string
  INICIATIVAS_LOCAIS?: string
  DESAFIOS_PRESERVACAO?: string
}

export interface FalanteLing {
  ID_FALANTE: number
  IDADE: number
  GENERO?: string
  OCUPACAO?: string
  ID_COMUNIDADE: number
  ID_LINGUA: number
}

export interface RecursoLing {
  ID_RECURSO: number
  ID_LINGUA: number
  ID_COMUNIDADE?: number
  TIPO?: string
  AUTOR?: string
  DATA_CRIACAO?: Date
  METODOLOGIA_UTILIZADA?: string
  FORMATO_DIGITAL?: string
  LICENSA_USO?: string
  AVALIACAO_QUALIDADE?: string
}

export interface EspecialistaLing {
  ID_ESPECIALISTA: number
  ID_LINGUA: number
  PRIMEIRO_NOME: string
  APELIDO: string
  FORMACAO_ACADEMICA?: string
  EXP_PROFISSIONAL?: string
  PUB_RELEVANTES?: string
}

export interface ContribuicaoComunitaria {
  ID_CONTRIBUICAO: number
  ID_LINGUA: number
  TIPO_CONTRIBUICAO?: string
  CONTEXTO_CULTURAL?: string
  IDENTIFICACAO_CONTRIBUENTE?: string
  DATA_REGISTRO?: Date
  METOD_COLETA?: string
  VALIDACAO_ESPECIALISTA?: number
  CONSENTIMENTO_USO?: number
}

export interface ProjEd {
  ID_PROJECTO: number
  ID_COMUNIDADE: number
  ID_RECURSO_LING?: number
  NOME_PROJECTO: string
  OBJETIVO_PROJETO?: string
  PUBLICO_ALVO?: string
  METODOLOGIA_PEDAGOGICA?: string
  DURACAO?: string
  RESULTADOS_ESPERADOS?: string
  INDICADORES_AVALIACAO?: string
}
