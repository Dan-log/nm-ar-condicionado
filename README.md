# N&M Ar Condicionado

Projeto inicial do sistema web da N&M Ar Condicionado, para a Atividade 1 do Projeto Integrador Extensionista II. A página apresenta serviços da empresa e consulta uma API Express para mostrar seu status.

## Requisitos

- Node.js (versão compatível com Vite 7)
- npm

## Como executar

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie a API em um terminal:
   ```bash
   npm run api
   ```
3. Inicie o Vite em outro terminal:
   ```bash
   npm run dev
   ```
4. Abra http://localhost:5173 no navegador.

A página deverá exibir `Status da API: ok`.

## Endpoint

`GET /api/health`

Resposta esperada:

```json
{
  "status": "ok",
  "empresa": "N&M Ar Condicionado",
  "mensagem": "API funcionando corretamente"
}
```

## Observação

O arquivo `.env` é local e não deve ser enviado ao GitHub. O `.env.example` pode ser publicado como modelo.
## Objetivo do projeto

Apresentar os serviços da N&M Ar Condicionado e iniciar o desenvolvimento de uma plataforma web para apoiar a organização e divulgação das atividades da empresa.

## Serviços oferecidos

- Instalação de ar-condicionado.
- Manutenção preventiva e corretiva.
- Higienização de equipamentos.
- Reparos e assistência técnica.