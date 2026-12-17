# Valotto Serviços Contábeis — site

Site institucional estático (HTML, CSS e JavaScript puro) para um escritório de
contabilidade do Distrito Federal que também atende o Entorno (GO).

## Estrutura

```
index.html        Página única com todas as seções
css/style.css     Estilos (cores e fontes nas variáveis do topo do arquivo)
js/main.js        Menu mobile, animações e formulário que abre o WhatsApp
img/favicon.svg   Ícone da aba do navegador
```

## Como visualizar

Abra o `index.html` no navegador, ou sirva a pasta:

```
python3 -m http.server 8000
```

e acesse http://localhost:8000.

## Ajustes rápidos

- **Trocar o nome da empresa:** procure por `Valotto` em `index.html` e `js/main.js`
  e substitua pelo novo nome (aparece no título, logotipo, textos e mensagens do WhatsApp).
- **Trocar o WhatsApp:** procure por `5561985482658` em `index.html` e `js/main.js`
  (formato: 55 + DDD + número, só dígitos). O número exibido aparece como `(61) 98548-2658`.
- **Cores:** edite as variáveis `--navy-*`, `--sand-*` e `--gold-*` no topo de `css/style.css`.

## Itens a completar antes de publicar

- Número do registro no CRC-DF (normalmente exibido no rodapé).
- E-mail, endereço e horário de atendimento, se desejar.
- Logotipo definitivo (hoje é um monograma "V" feito em CSS).

## Publicação

Por ser um site estático, pode ser publicado gratuitamente no GitHub Pages,
Netlify, Vercel ou em qualquer hospedagem comum.
