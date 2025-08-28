# Teste de Carga com K6

Este repositório contém um script básico para testes de carga utilizando a ferramenta [K6](https://k6.io/).

## Sobre o script

- Simula 10 usuários virtuais (VUs) realizando requisições HTTP
- Duração do teste: 10 segundos
- Endpoint testado: [https://test-api.k6.io/public/crocodiles/](https://test-api.k6.io/public/crocodiles/)
- Verifica se o status da resposta é 200 (OK)

## Como rodar

1. Instale o [K6](https://k6.io/docs/getting-started/installation/)
2. Clone este repositório
3. Execute o comando:

```bash
k6 run teste-basico.js
