# Nativa Aquarismo — projeto demonstrativo

Landing page de portfólio para uma marca fictícia de nutrição para aquários. O projeto usa HTML, CSS e JavaScript puro, com inspiração na organização editorial e nas áreas para consumidores e lojistas vistas em sites do segmento. A marca, os produtos e os preços são originais e fictícios; não há vínculo com a Poytara.

![Prévia visual completa da interface Nativa — mockup](assets/preview-site.webp)

*Mockup de apresentação baseado no HTML e no CSS do projeto; não é uma captura real de navegador.*

## Como abrir

1. Extraia o arquivo ZIP.
2. Abra a pasta no VS Code.
3. Abra `index.html` com a extensão Live Server ou execute na pasta:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`.

## O que está implementado

- Layout responsivo para desktop e celular.
- Menu móvel e painel de busca.
- Catálogo com filtros por habitat e espécie, busca por texto e ordenação por preço.
- Sacola lateral com adicionar, remover, alterar quantidade e calcular subtotal.
- Formulário demonstrativo de newsletter.
- Estados vazios, mensagens de retorno, rótulos acessíveis e suporte a movimento reduzido.
- Imagem de aquário criada para o projeto e embalagens ilustrativas montadas em CSS.

## Arquivos

- `index.html` — conteúdo e estrutura semântica.
- `styles.css` — identidade visual, componentes e regras responsivas.
- `app.js` — catálogo, filtros, busca, sacola e interações.
- `assets/aquario-hero.webp` — imagem principal do aquário.
- `assets/preview-site.webp` — mockup visual da página inicial para o README.

## Limites do protótipo

Não há backend, pagamento, envio de pedidos ou armazenamento de e-mails. O catálogo e os preços são demonstrações. O endereço de contato usa `nativa.exemplo` e precisa ser substituído por um endereço real antes de qualquer uso público. As fontes são carregadas do Google Fonts; sem internet, o navegador usa fontes de sistema.
