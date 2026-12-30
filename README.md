# Mosco Torrefação

Landing page de uma torrefação, com vitrine de cinco cafés, guia de moagem, clube de assinatura e pedido pelo WhatsApp.

- Cafés, preços e cores: lista `BLENDS` no topo de `app.js`.
- Moagens e preparo: lista `METHODS`. Planos: lista `PLANS`.
- WhatsApp: `WHATSAPP` no topo de `app.js`.
- Fotos: pasta `img/`, com uma versão menor de cada uma para celular.

Site estático, sem build. A página usa só o Lenis, em `vendor/`.

## Movimento da vitrine

O script `torra.js`, carregado antes de `app.js`, anima as mesmas fotos usadas em repouso. Os contornos em `details` seguem a ordem de `BLENDS` e usam coordenadas de 960 × 540. Atualize esses contornos ao trocar as fotos. A tarja “Moído” fica vinculada ao pacote. O módulo de animação não controla a compra.

Os ingredientes se acomodam até 0,90 s. No trecho final, as camadas já alinhadas revelam a textura e a iluminação originais. O efeito inteiro termina em 1,34 s. Os grãos em primeiro plano usam duas sequências de rotações pré-renderizadas em `img/graos-3d.webp`. A troca ainda funciona sem esse arquivo e respeita a preferência de movimento reduzido.

Para conferir localmente, rode `python3 -m http.server 8080` na pasta do projeto e abra http://localhost:8080. Percorra os cinco cafés, inverta a direção, troque a moagem durante a transição e confirme o resumo do pedido. O botão seguinte abre uma conversa real no WhatsApp.

## Integração com o repositório

O pacote contém o site completo. Em relação à revisão 9eb8706 de igorestevam/mosco-cafe, a vitrine altera `index.html`, `style.css` e `app.js`. Os arquivos novos são `torra.js` e `img/graos-3d.webp`. Ao integrar em outra revisão, preserve mudanças mais recentes. Mantenha a ordem dos scripts Lenis, torra.js e app.js. As gravações servem para avaliação e não entram no site.
