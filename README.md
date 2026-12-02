# Minha Biblioteca — App

Aplicativo mobile de estante pessoal, feito com **React Native + Expo**, que
consome uma API REST própria. Permite **cadastrar, listar, buscar, editar e
excluir livros**, com status de leitura, avaliação por estrelas e anotações.

> API/backend: **[minha-biblioteca-api](https://github.com/JGOliveiraQ/minha-biblioteca-api)**

<p align="center">
  <img src="docs/home.jpeg" width="360" alt="Tela inicial do app" />
  <img src="docs/form.jpeg" width="360" alt="Formulário de cadastro" />
</p>

---

## Sumário

- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como rodar](#como-rodar)
- [Configurando o endereço da API](#configurando-o-endereço-da-api)
- [Scripts](#scripts)
- [Solução de problemas](#solução-de-problemas)

## Funcionalidades

- **CRUD completo** de livros, persistido no backend:
  - cadastrar novo livro;
  - listar a estante;
  - editar qualquer registro;
  - excluir com confirmação.
- Busca por título, autor ou gênero (com debounce, direto na API).
- Filtro por status de leitura (Quero ler, Lendo, Lido) com contadores.
- Ordenação por mais recentes, ordem alfabética ou avaliação.
- Cards com capa gerada a partir do título, status, estrelas e anotações.
- Resumo da estante no topo (total, lendo e lidos).
- Pull-to-refresh, estados de carregamento, lista vazia e mensagens de erro
  amigáveis quando a API está fora do ar.
- Feedback visual (toasts) após cada operação.

## Tecnologias

| Camada        | Tecnologia                                  |
| ------------- | ------------------------------------------- |
| Mobile        | React Native 0.88 + Expo SDK 58             |
| Navegação     | Expo Router                                 |
| Ícones        | `@expo/vector-icons` (Ionicons)             |
| Gradiente     | `expo-linear-gradient`                      |
| Dados         | `fetch` + API REST (Node/Express/Mongoose)  |

## Estrutura do projeto

```
frontend/
├── src/
│   ├── app/
│   │   ├── _layout.jsx           # Layout raiz (SafeArea + Stack)
│   │   └── index.jsx             # Tela principal (estante)
│   ├── api/
│   │   ├── client.js             # fetch, timeout e resolução da URL da API
│   │   └── books.js              # Chamadas do CRUD de livros
│   ├── components/
│   │   ├── BookCard.jsx          # Card do livro
│   │   ├── BookFormModal.jsx     # Formulário de cadastro/edição
│   │   ├── ConfirmDialog.jsx     # Confirmação de exclusão
│   │   ├── EmptyState.jsx        # Estado vazio
│   │   ├── FilterChips.jsx       # Filtros por status
│   │   ├── LibraryHeader.jsx     # Cabeçalho com estatísticas
│   │   ├── SearchBar.jsx         # Campo de busca
│   │   ├── StarRating.jsx        # Estrelas (exibição e edição)
│   │   ├── StatusBadge.jsx       # Badge de status
│   │   └── Toast.jsx             # Mensagens de feedback
│   ├── constants/books.js        # Status, ordenação e capas
│   └── theme/index.js            # Cores, espaçamentos e sombras
├── app.json
└── package.json
```

## Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org) 18 ou superior
- App **Expo Go** no celular ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) /
  [iOS](https://apps.apple.com/app/expo-go/id982107779)) **ou** um emulador
  Android/iOS
- O **backend rodando** — siga as instruções do
  [repositório da API](https://github.com/JGOliveiraQ/minha-biblioteca-api)

### 1. Clone e instale as dependências

```bash
git clone https://github.com/JGOliveiraQ/minha-biblioteca-app.git
cd minha-biblioteca-app
npm install
```

### 2. Inicie o backend

Em outro terminal:

```bash
cd minha-biblioteca-api
npm install
cp .env.example .env   # configure a MONGODB_URI
npm run seed           # opcional: dados de exemplo
npm run dev
```

A API precisa estar acessível em `http://SEU_IP:3333`.

### 3. Inicie o app

```bash
npx expo start
```

- **Celular físico:** escaneie o QR Code com o Expo Go (celular e computador na
  mesma rede Wi-Fi).
- **Emulador Android:** pressione `a`.
- **iOS Simulator (macOS):** pressione `i`.
- **Navegador:** pressione `w` (útil para testar rapidamente).

> O app detecta automaticamente o IP da máquina que está rodando o Expo e usa
> `http://<esse-ip>:3333` como API. Se a sua rede exigir configuração manual,
> veja a seção abaixo.

## Configurando o endereço da API

A URL é resolvida em `src/api/client.js`, nesta ordem:

1. `EXPO_PUBLIC_API_URL`, se definida;
2. o host do servidor Expo/Metro (funciona em celular físico);
3. `http://10.0.2.2:3333` no emulador Android e `http://localhost:3333` no
   iOS/web.

Para fixar um endereço, crie um arquivo `.env` na raiz do projeto:

```env
EXPO_PUBLIC_API_URL=http://192.168.0.10:3333
```

Depois reinicie o Expo com `npx expo start --clear`.

> Em produção (build publicado), a variável `EXPO_PUBLIC_API_URL` precisa
> apontar para a URL pública da API.

## Scripts

| Comando           | Descrição                                  |
| ----------------- | ------------------------------------------ |
| `npm start`       | Inicia o Expo em modo interativo           |
| `npm run android` | Inicia no emulador/dispositivo Android     |
| `npm run ios`     | Inicia no simulador iOS (macOS)            |
| `npm run web`     | Inicia a versão web                        |

## Solução de problemas

**"Não foi possível conectar à API"**

- Confirme que o backend está rodando (`http://localhost:3333/api/health`).
- Celular físico: use o IP da máquina na rede Wi-Fi, não `localhost`.
- Firewall do Windows: permita o Node.js na rede privada (porta 3333).
- Emulador Android: o host da sua máquina é `10.0.2.2` (o app já usa esse
  endereço como fallback).

**A lista não atualiza após criar/editar**

- Puxe a lista para baixo (pull-to-refresh) ou confira os logs da API.

**Metro com cache antigo**

```bash
npx expo start --clear
```

---

Desenvolvido por **João Guilherme Oliveira Queiroz de Moura** para a
Atividade Individual 06 — App Fullstack.
