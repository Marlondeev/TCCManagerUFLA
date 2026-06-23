# TCC Manager UFLA

Frontend em React para consumir a API Django REST Framework do projeto de gestao de TCCs da UFLA.

## Como rodar

1. Instale as dependencias:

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

3. Ajuste a URL da API, se necessario:

```env
VITE_API_URL=http://localhost:8000/api
```

4. Inicie o frontend:

```bash
npm run dev
```

## Backend esperado

O backend deve estar rodando em `http://localhost:8000` com os endpoints:

- `/api/tccs/`
- `/api/tccs/estatisticas/`
- `/api/alunos/`
- `/api/professores/`
- `/api/cursos/`
- `/api/departamentos/`
- `/api/unidades-academicas/`

Para upload de PDF, os formularios enviam o campo `arquivo` usando `multipart/form-data`.

## Funcionalidades implementadas

- Dashboard com cards de estatisticas e graficos com Recharts.
- Listagem de TCCs com busca por titulo e filtros por status, curso, orientador e aluno.
- Cadastro de TCC com os campos obrigatorios reais do backend.
- Upload e troca de arquivo PDF usando `multipart/form-data`.
- Edicao, detalhes e exclusao de TCCs.
- Alteracao de status diretamente na tabela.
- Kanban separado por status.
- Listagens auxiliares de alunos, professores, cursos e departamentos.
- Layout responsivo com sidebar, header, cards, tabelas, loading, erros e estados vazios.

## Observacoes de integracao

O serializer do backend retorna IDs para relacionamentos como `aluno`, `orientador` e `curso`. Por isso o frontend carrega alunos, professores e cursos em paralelo e resolve os nomes localmente.

Os status enviados para a API usam os valores `0`, `1`, `2` e `3`, conforme o backend espera.
