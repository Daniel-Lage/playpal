# PlayPal

Comsiste em uma rede social para pessoas compartilharem playlists e músicas, publicarem posts e interagirem seguindo outros usuários.

## Demonstração

<details open>
  <summary><strong>Desktop</strong></summary>
  <br>
  <table>
    <tr>
      <td align="center"><img src="public/home.png" alt="Início pelo computador" height="430"><br><strong>Início</strong></td>
    </tr>
    <tr>
      <td align="center"><img src="public/notifications.png"  alt="Notificações pelo computador" height="430"><br><strong>Notificações</strong></td>
    </tr>
    <tr>
      <td align="center"><img src="public/playlist.png"  alt="Playlist pelo computador" height="430"><br><strong>Playlist</strong></td>
    </tr>
    <tr>
      <td align="center"><img src="public/playlists.png"  alt="Playlists pelo computador" height="430"><br><strong>Playlists</strong></td>
    </tr>
    <tr>
      <td align="center"><img src="public/signin.png"  alt="Entrada pelo computador" height="430"><br><strong>Entrada</strong></td>
    </tr>
    <tr>
      <td align="center"><img src="public/user.png"  alt="Usuario pelo computador" height="430"><br><strong>Usuario</strong></td>
    </tr>
    <tr>
      <td align="center"><img src="public/users.png"  alt="Usuarios pelo computador" height="430"><br><strong>Usuarios</strong></td>
    </tr>
  </table>
</details>

<details>
  <summary><strong>Mobile</strong></summary>
  <br>
  <table>
    <tr>
      <td align="center"><img src="public/homemobile.jpeg" width="240" alt="Início pelo celular"><br><strong>Início</strong></td>
      <td align="center"><img src="public/notificationsmobile.jpeg" width="240"  alt="Notificações pelo celular"><br><strong>Notificações</strong></td>
      <td align="center"><img src="public/playlistmobile.jpeg" width="240"  alt="Playlist pelo celular"><br><strong>Playlist</strong></td>
    </tr>
    <tr>
      <td align="center"><img src="public/playlistsmobile.jpeg" width="240"  alt="Playlists pelo celular"><br><strong>Playlists</strong></td>
      <td align="center"><img src="public/signinmobile.jpeg" width="240"  alt="Entrada pelo celular"><br><strong>Entrada</strong></td>
      <td align="center"><img src="public/usermobile.jpeg" width="240"  alt="Usuario pelo celular"><br><strong>Usuario</strong></td>
    </tr>
    <tr>
      <td align="center"><img src="public/usersmobile.jpeg" width="240"  alt="Usuarios pelo celular"><br><strong>Usuarios</strong></td>
    </tr>
  </table>
</details>

## Tecnologias

Linguagem: Typescript

Framework: Nextjs (Implantado na nuvem com Vercel)

Banco de dados: PostgreSQL (Com Drizzle ORM e armazenado na nuvem com Vercel Storage)

Armazenamento de arquivos: uploadthing

Estilização: Tailwind CSS

Autenticação: NextAuth (Inclui provedor de conta da API do Spotify)

## Estrutura das pastas

```
playpal
├── public/
└── src/
    ├── api/
    ├── app/
    ├── components/
    ├── helpers/
    ├── hooks/
    ├── lib/
    ├── models/
    ├── server/
    └── styles/
```

## Roteamento

```
playpal
├── /home Y
├── /liked-songs
├── /notifications Y
├── /playlists Y
│   ├── /[playlistId] Y
│   ├── /[playlistId]/likes
│   └── [playlistId]/replies
├── /posts/[postId] Y
│   └── /likes
├── /search
├── /setup
├── /signin Y M
├── /users Y
│   └── /[userId] Y
│       ├── /followers
│       ├── /following
│       ├── /likes
│       ├── /likes/playlists
│       ├── /playlists
│       └── /replies
└── /verify-email
```

## Execução local

### Pré-requisitos

- Node.js 18.17 ou superior.
- pnpm 10.32.1, versão declarada no `package.json`.
- Acesso a um banco de dados PostgreSQL.
- Credenciais dos serviços usados pela aplicação: Spotify, envio de e-mail e UploadThing. Sem elas, os recursos correspondentes (autenticação, e-mail ou upload) podem não funcionar.

```bash
pnpm install
cp .env.example .env
```

Instale as dependências e crie o arquivo local de configuração

```
SPOTIFY_CLIENT_CODE=
SPOTIFY_CLIENT_SECRET=
SPOTIFY_CLIENT_ID=
```

Spotify: código Basic (client ID e secret codificados), secret e ID do app

```

NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=
```

URL local e segredo usado pelo NextAuth

```

POSTGRES_DATABASE=
POSTGRES_HOST=
POSTGRES_PASSWORD=
POSTGRES_USER=
POSTGRES_PRISMA_URL=
POSTGRES_URL_NO_SSL=
POSTGRES_URL_NON_POOLING=
POSTGRES_URL=
```

PostgreSQL: a aplicação exige POSTGRES_URL; as outras são usadas por scripts/configurações do banco

```

EMAIL_SERVER_USER=
EMAIL_SERVER_PASSWORD=
EMAIL_FROM=
```

E-mail de autenticação

```

UPLOADTHING_TOKEN=
UPLOADTHING_APP_ID=
```

Upload de arquivos

```

FALLBACK_REFRESH_TOKEN=
```

Opcional: token de atualização de uma conta Spotify existente para exibir conteúdo
da API do Spotify a visitantes sem conta local


```bash
pnpm dev
```
Com as variáveis configuradas, inicie o servidor de desenvolvimento. A aplicação ficará disponível em `http://127.0.0.1:3000`.

## Versão Oficial

O site está disponivel no link: [https://playpal-fm.vercel.app](https://playpal-fm.vercel.app/)
