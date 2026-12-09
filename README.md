# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@0.17.0 create --template minimal --types ts --add prettier eslint --install npm recipe-app
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

The Dockerfile builds a standalone SvelteKit server with `adapter-node` on Node 24.
Set `RECIPE_DATA_DIR` to the writable, mounted recipe directory at runtime; it is
not baked into the image. Behind a reverse proxy, set `ORIGIN` to the public
origin (including `https://`) if the adapter cannot infer it correctly. An
incorrect origin causes recipe form submissions to return HTTP 403.

After rebuilding the image, `/health` should return HTTP 204 with the existing
recipe mount. No recipe data migration is needed.
