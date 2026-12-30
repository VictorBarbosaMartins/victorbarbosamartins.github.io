# AstroGYN · Victor Barbosa Martins

Site acadêmico do grupo AstroGYN no Instituto de Física da Universidade Federal de Goiás.

[Português](https://victorbarbosamartins.github.io/pt/) · [English](https://victorbarbosamartins.github.io/)

## Atualizar o site

Edite o arquivo em inglês em `_pages/` e a versão em português em `_pages/pt/`. Mantenha os endereços definidos por `permalink` e `alternate` para que a troca de idioma abra a página equivalente.

| Arquivo | Página |
| --- | --- |
| `about.html` | Início e temas de pesquisa |
| `publications.html` | Publicações |
| `cv.html` | Currículo |
| `teaching.html` | Ensino |
| `group.html` | Grupo de pesquisa |
| `news.html` | Notícias |
| `visitors.html` | Visitantes |

Para incluir uma notícia, adicione o novo artigo antes do primeiro em cada idioma. As duas versões podem usar o mesmo arquivo em `images/`. Traduza também a legenda e o texto alternativo da imagem.

O layout compartilhado fica em `_layouts/astrogyn.html`. O cabeçalho, o rodapé e a janela de contato de cada idioma ficam em `_includes/astro/`. Os estilos e o JavaScript ficam em `assets/astro/`.

## Testar localmente

Com Ruby e Bundler instalados, execute os comandos na raiz do projeto.

```sh
bundle install
bundle exec jekyll serve
```

Abra [a página inicial em inglês](http://localhost:4000/) e [a versão em português](http://localhost:4000/pt/). O GitHub Pages publica a partir da raiz do branch `master`.
