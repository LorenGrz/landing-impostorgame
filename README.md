# landing-impostorgame

Landing estática de portfolio para [ImpostorGame](https://github.com/LorenGrz/ImpostorGame): el juego
del impostor para jugar en grupo pasando un solo celular.

No tiene lógica propia: describe el juego con capturas reales y enlaza al juego y a su repositorio.

- Juego: https://lorengrz.github.io/ImpostorGame/
- Landing: https://lorengrz.github.io/landing-impostorgame/

## Stack

- Next.js 16 (App Router, `output: 'export'`)
- React 19 y TypeScript
- Tailwind CSS
- npm, Node 22

## Comandos

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # genera ./out
npm run lint
```

Se despliega a GitHub Pages con GitHub Actions en cada push a `master`.
