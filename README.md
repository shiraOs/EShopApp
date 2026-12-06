# Ecommerce Shopping App

This project uses React, Vite, Node.js, and Express. Use Node.js 20.19+ on
Node 20, 22.12+ on Node 22, or Node.js 24 or later.

## Run a production build locally

```sh
npm ci
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000). The build also installs
the Express server dependencies from the server lockfile.

## Develop the frontend

Run `npm ci` and `npm --prefix server ci`, then run `npm start` and
`npm run start-client` in separate terminals. Open
[http://localhost:5173](http://localhost:5173). The frontend dev server
forwards product requests to Express on port 3000. Set `API_PROXY_TARGET`
when Express is listening elsewhere.

Run `npm test` to run frontend tests.

## Deployment

The project was originally deployed [on Heroku](https://my-eshopping-app.herokuapp.com/).
