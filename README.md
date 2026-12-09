# Front Jor Locações

Aplicação web construída com Next.js para a experiência de locações da Jor.

## Pré-requisitos

- Node.js 22.12 ou superior
- npm

## Como executar localmente

1. Na raiz do projeto, instale as dependências:

   ```bash
   npm install
   ```

2. Crie o arquivo `.env.local` na raiz do projeto com a URL da API:

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:4010
   ```

3. Abra um terminal para iniciar o mock da API e mantenha-o aberto:

   ```bash
   npm run mock
   ```

   O mock disponibiliza os dados do tenant em
   [http://localhost:4010/public/tenant](http://localhost:4010/public/tenant).

4. Abra outro terminal na raiz do projeto e inicie o Next.js:

   ```bash
   npm run dev
   ```

5. Acesse a página de design system:
   [http://localhost:3000/design-system](http://localhost:3000/design-system).

O mock precisa continuar rodando enquanto a página estiver sendo usada. Se a API
estiver indisponível, a página mostrará uma mensagem com a opção de tentar
novamente. Depois de iniciar o mock, use **Tentar novamente** ou recarregue a
página.

## Comandos úteis

- `npm run lint`: verifica o código com ESLint.
- `npm run build`: cria o build de produção.
- `npm start`: inicia o build de produção após executar `npm run build`.
