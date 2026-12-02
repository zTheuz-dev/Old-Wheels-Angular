# 🚗 Old Wheels

Site de um encontro de carros e motos antigos, feito com **Angular**.
Tem página inicial, página do evento e galeria de veículos, com layout responsivo.

> Projeto em grupo da disciplina de **Desenvolvimento Web** da Univille (Prof.ª Sabrina B. Moreira).
> É a segunda versão do [Old Wheels em HTML e CSS](https://github.com/zTheuz-dev/Old-wheels), agora com componentes e rotas.

![Página inicial](docs/screenshots/home.jpg)

<p>
  <img src="docs/screenshots/galeria.jpg" alt="Galeria" width="64%">
  <img src="docs/screenshots/mobile.jpg" alt="Versão para celular" width="30%">
</p>

## Funcionalidades

- Página inicial com destaque da edição
- Página do evento
- Galeria de veículos clássicos
- Navegação entre páginas sem recarregar (Angular Router)
- Layout responsivo para celular e computador

## Tecnologias

- Angular 21 e TypeScript
- HTML5 e CSS3
- Angular Router
- GitHub Actions para publicar no GitHub Pages

## Como rodar

Pré-requisito: Node.js 20 ou mais recente.

```bash
npm install
npm start
```

Abra http://localhost:4200 no navegador.

Para gerar a versão de produção:

```bash
npm run build
```

## Estrutura

```
src/app/
├── app.routes.ts        # rotas: /, /evento e /galeria
├── components/
│   ├── header/          # cabeçalho com o menu
│   └── footer/          # rodapé
└── pages/
    ├── home/
    ├── events/
    └── gallery/
```

## Equipe

- Gabriel Wessler Costa
- Matheus Fernando Galvão Aguiar
- Maria Clara Agapito
- João Vitor Ribeiro
