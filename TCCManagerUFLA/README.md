# TCC Manager UFLA

Frontend em React para consumir a API Django REST Framework do projeto de gestão de TCCs da UFLA.

## Como rodar

1. Instale as dependências:

```bash
npm install
```

2. Copie o arquivo de ambiente:

```bash
cp .env.example .env
```

No Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

3. Ajuste a URL da API, se necessário:

```env
VITE_API_URL=http://localhost:8000/api
```

4. Inicie o frontend:

```bash
npm run dev
```

## Como rodar com Docker

O arquivo `docker-compose.yml` considera esta organização de pastas:

```text
faculdade/
├── TCCManagerUFLA/
└── projeto-gestao-tccs/
```

O backend permanece sem alterações e é montado no contêiner por volume.

Na pasta `TCCManagerUFLA`, execute:

```bash
docker compose up --build
```

Em instalações que usam o comando independente:

```bash
docker-compose up --build
```

Depois, acesse:

- Frontend: `http://localhost:8080`
- Backend: `http://localhost:8000/api/`

Para encerrar:

```bash
docker-compose down
```

As portas podem ser alteradas no arquivo `.env`:

```env
FRONTEND_PORT=8080
BACKEND_PORT=8000
```

O Compose executa as migrações automaticamente, mas não executa `load.py`, pois esse script apaga e recria os dados.

## Backend esperado

O backend deve estar rodando em `http://localhost:8000` com os endpoints:

- `/api/tccs/`
- `/api/tccs/estatisticas/`
- `/api/alunos/`
- `/api/professores/`
- `/api/cursos/`
- `/api/departamentos/`
- `/api/unidades-academicas/`

Para upload de PDF, os formulários enviam o campo `arquivo` usando `multipart/form-data`.

## Funcionalidades implementadas

- Dashboard com cards de estatísticas e gráficos com Recharts.
- Listagem de TCCs com paginação de 10 registros, busca por título e filtros por status, curso, orientador e aluno.
- Cadastro de TCC com os campos obrigatórios reais do backend.
- Upload e troca de arquivo PDF usando `multipart/form-data`.
- Edição, detalhes e exclusão de TCCs.
- Alteração de status diretamente pelo badge da tabela.
- Kanban com alteração de status por arrastar e soltar.
- Listagens auxiliares paginadas de alunos, professores, cursos e departamentos.
- Layout responsivo com sidebar, header, cards, tabelas, loading, erros e estados vazios.

## Observações de integração

O serializer do backend retorna IDs para relacionamentos como `aluno`, `orientador` e `curso`. Por isso o frontend carrega alunos, professores e cursos em paralelo e resolve os nomes localmente.

Os status enviados para a API usam os valores `0`, `1`, `2` e `3`, conforme o backend espera.
