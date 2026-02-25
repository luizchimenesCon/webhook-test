# Node Webhook Test

Mini projeto em Node para receber um payload em uma rota única e imprimir no console.

## Como rodar

```bash
npm install
npm start
```

Servidor sobe em `http://localhost:3000`.

## Teste rápido

```bash
curl -X POST http://localhost:3000/webhook \
  -H 'Content-Type: application/json' \
  -d '{"hello":"world"}'
```

## Usando com ngrok

```bash
ngrok http 3000
```

Use a URL pública do ngrok e aponte para:

```
https://<id>.ngrok.io/webhook
```
