# Mosco Torrefação

Landing page de uma torrefação, com vitrine de cinco cafés, guia de moagem, clube de assinatura e pedido pelo WhatsApp.

- Cafés, preços e cores: lista `BLENDS` no topo de `app.js`.
- Moagens e preparo: lista `METHODS`. Planos: lista `PLANS`.
- WhatsApp: `WHATSAPP` no topo de `app.js`.
- Fotos: pasta `img/`, com uma versão menor de cada uma para celular.

Site estático, sem build. A página usa só o Lenis, em `vendor/`.

## Vitrine com queda de grãos

Esta pasta contém o site completo da Mosco. Para testar, extraia o ZIP e abra o index.html ou sirva a pasta com um servidor estático. A troca ocorre ao escolher um café, tocar nas setas ou deslizar a foto. O botão de conferência mostra a mensagem. A ação seguinte abre uma conversa real no WhatsApp.

### Integração com a última revisão

- A partir de Mosco_Revisado, os arquivos alterados são index.html, app.js, style.css e este README. Os arquivos novos são torra.js e img/graos-3d.webp. Se a versão do repositório tiver mudanças posteriores, integre apenas essas diferenças e preserve a capa de compartilhamento mais recente.
- A ordem dos scripts é Lenis, torra.js e app.js. O catálogo e o pedido continuam em app.js. O módulo torra.js só controla a transição. A ficha muda junto com o pedido, inclusive se a foto ainda estiver carregando.
- A cena usa as fotos já aprovadas, máscaras alinhadas com a silhueta de cada embalagem e um único WebP transparente com duas sequências de 32 ângulos de grãos modelados em 3D. Cada troca muda as trajetórias. Os grãos maiores passam junto à câmera e os menores podem quicar na mesa.
- A entrada dura cerca de 0,8 s. As últimas partículas desaparecem em 1,56 s. O controle responde durante toda a troca. Com redução de movimento ativa, a foto troca diretamente. Sem o arquivo de grãos, a escolha de café permanece disponível.
- O recorte foi ajustado individualmente para esta série de fotos. Ao substituir uma foto, confira os contornos, a posição da tarja de moagem e o ponto de contato com a mesa, especialmente no Caramelo & Baunilha, cuja flor cobre parte do canto direito.

### Conferência antes de publicar

Compare a troca nos dois sentidos, entre Menta e Frutas Cítricas e entre Clássico e Trufado. Faça trocas rápidas com a opção Moído marcada e confira o nome e o preço no pedido. Teste também no Safari de um iPhone. Não é necessário enviar uma mensagem. As gravações da transição servem apenas como referência visual.
