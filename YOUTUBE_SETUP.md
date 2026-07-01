# Integração com YouTube

Crie um arquivo `.env.local` na raiz do projeto com:

```env
YOUTUBE_API_KEY=sua_chave_aqui
YOUTUBE_CHANNEL_ID=UCtGm1YeKDFpiu2e_XYy1ldw
```

Depois reinicie o servidor:

```bash
npm run dev
```

Para testar, abra:

```text
http://localhost:3000/api/youtube
```

Se retornar `videos: []`, veja o campo `error/details`.
