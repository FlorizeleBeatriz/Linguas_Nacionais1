# Instituto de Línguas Nacionais - WebApp

Aplicação web para documentação, preservação e promoção das línguas nacionais de Moçambique.

## Tecnologias

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Base de Dados**: Oracle Database
- **UI Components**: shadcn/ui, Radix UI
- **Data Fetching**: SWR

## Configuração

### 1. Instalar Dependências

\`\`\`bash
npm install
\`\`\`

### 2. Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto com as seguintes variáveis:

\`\`\`env
ORACLE_USER=E20230609
ORACLE_PASSWORD=20230609
ORACLE_CONNECTION_STRING=172.20.10.3:1521/XE
\`\`\`

### 3. Configurar Oracle Instant Client

O pacote `oracledb` requer o Oracle Instant Client instalado no sistema.

**Windows:**
1. Baixe o Oracle Instant Client Basic do site da Oracle
2. Extraia para `C:\oracle\instantclient_XX_X`
3. Adicione o diretório ao PATH do sistema

**Linux:**
\`\`\`bash
sudo apt-get install libaio1
wget https://download.oracle.com/otn_software/linux/instantclient/instantclient-basic-linux.x64-XX.X.zip
unzip instantclient-basic-linux.x64-XX.X.zip
sudo mv instantclient_XX_X /opt/oracle/
echo /opt/oracle/instantclient_XX_X > /etc/ld.so.conf.d/oracle-instantclient.conf
sudo ldconfig
\`\`\`

**macOS:**
\`\`\`bash
brew tap InstantClientTap/instantclient
brew install instantclient-basic
\`\`\`

### 4. Executar a Aplicação

\`\`\`bash
npm run dev
\`\`\`

A aplicação estará disponível em `http://localhost:3000`

## Estrutura do Projeto

\`\`\`
├── app/                      # Páginas e rotas da aplicação
│   ├── api/                  # API Routes (Backend)
│   │   ├── linguas/          # Endpoints de línguas
│   │   ├── comunidades/      # Endpoints de comunidades
│   │   ├── recursos/         # Endpoints de recursos
│   │   ├── projetos/         # Endpoints de projetos
│   │   ├── contribuicoes/    # Endpoints de contribuições
│   │   ├── variantes/        # Endpoints de variantes
│   │   └── estatisticas/     # Endpoints de estatísticas
│   ├── linguas/              # Páginas de línguas
│   ├── comunidades/          # Páginas de comunidades
│   ├── recursos/             # Páginas de recursos
│   ├── projetos/             # Páginas de projetos
│   ├── admin/                # Painel administrativo
│   └── dashboard/            # Dashboard do usuário
├── components/               # Componentes React
│   ├── ui/                   # Componentes UI (shadcn)
│   └── admin/                # Componentes administrativos
├── lib/                      # Utilitários e configurações
│   ├── db/                   # Conexão e tipos do banco de dados
│   │   ├── oracle-connection.ts
│   │   └── types.ts
│   └── hooks/                # Custom hooks
│       └── use-api.ts        # Hooks para consumir APIs
└── public/                   # Arquivos estáticos
\`\`\`

## Funcionalidades

### Perfis de Usuário

1. **Admin**: CRUD completo de todas as entidades
2. **Usuário Padrão**: Visualização e pesquisa de dados, submissão de contribuições
3. **Especialista**: Acesso ao tradutor de línguas e validação de contribuições

### Módulos Principais

- **Línguas**: Catálogo completo de línguas nacionais
- **Comunidades**: Informações sobre comunidades linguísticas
- **Recursos**: Materiais educacionais e documentação
- **Projetos**: Projetos de investigação e preservação
- **Contribuições**: Sistema de contribuições comunitárias
- **Comparador**: Comparação lado a lado de línguas
- **Tradutor**: Ferramenta de tradução (especialistas)
- **Relatórios**: Dashboards e estatísticas

## API Endpoints

### Línguas
- `GET /api/linguas` - Listar todas as línguas
- `GET /api/linguas/:id` - Buscar língua por ID
- `POST /api/linguas` - Criar nova língua
- `PUT /api/linguas/:id` - Atualizar língua
- `DELETE /api/linguas/:id` - Eliminar língua

### Comunidades
- `GET /api/comunidades` - Listar todas as comunidades
- `POST /api/comunidades` - Criar nova comunidade

### Recursos
- `GET /api/recursos` - Listar todos os recursos
- `POST /api/recursos` - Criar novo recurso

### Projetos
- `GET /api/projetos` - Listar todos os projetos
- `POST /api/projetos` - Criar novo projeto

### Contribuições
- `GET /api/contribuicoes` - Listar todas as contribuições
- `POST /api/contribuicoes` - Criar nova contribuição

### Variantes
- `GET /api/variantes` - Listar todas as variantes
- `POST /api/variantes` - Criar nova variante

### Estatísticas
- `GET /api/estatisticas` - Obter estatísticas gerais

## Desenvolvimento

Para adicionar novas funcionalidades:

1. Crie os endpoints necessários em `app/api/`
2. Adicione os tipos TypeScript em `lib/db/types.ts`
3. Crie hooks personalizados em `lib/hooks/use-api.ts`
4. Implemente os componentes UI necessários
5. Atualize as páginas para usar os novos hooks

## Licença

© 2025 Instituto de Línguas Nacionais de Moçambique
