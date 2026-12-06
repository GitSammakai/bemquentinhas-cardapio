# Bem Quentinhas Delivery

Site de apresentação e cardápio do **Bem Quentinhas**, marmitas caseiras em Botucatu/SP. O cliente escolhe os pratos, informa entrega ou retirada e envia o pedido pronto pelo WhatsApp.

## Dados do restaurante

| | |
|---|---|
| Endereço | Rua Rafael Lopes, 895, Botucatu/SP |
| Funcionamento | Segunda a sexta, das 10h30 às 14h45 |
| Atendimento | Apenas delivery e retirada |
| WhatsApp | (14) 99712-0475 |
| Instagram | [@bemquentinhas_btu](https://www.instagram.com/bemquentinhas_btu) |
| Pagamento | Pix, Nubank e pagamento na entrega |

## Estrutura

```
index.html          página (textos, endereço, horário, rodapé)
css/style.css       visual (cores do logo: creme, mostarda e vinho)
js/config.js        WhatsApp, cardápio, preços e fotos
js/app.js           abas, carrinho e mensagem do WhatsApp
assets/img/         logo e fotos dos pratos
```

## Como editar

- **Preços, pratos e descrições:** `js/config.js`, na lista `CATS`.
- **Fotos:** salve a imagem em `assets/img/pratos/` e ligue ao prato em `FOTOS`, usando o mesmo id do prato.
- **WhatsApp:** `WHATSAPP` e `WHATSAPP_EXIBIR` em `js/config.js`. O número também aparece em `index.html`, no bloco de dados estruturados.
- **Endereço, horário e pagamento:** `index.html` (faixa vinho, rodapé, bloco de dados estruturados) e `ENDERECO` em `js/config.js`.

## Rodar no computador

Não precisa instalar nada. Abra o `index.html` no navegador, ou rode `python3 -m http.server` na pasta do projeto.

## Publicar no GitHub Pages

1. Em **Settings → Pages**, escolha **Deploy from a branch**.
2. Selecione a branch `main` e a pasta `/ (root)`.
3. Salve. O endereço do site aparece em um ou dois minutos.
