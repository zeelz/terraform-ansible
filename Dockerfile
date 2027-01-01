FROM node:alpine

WORKDIR /express-app

COPY package*.json ./

RUN npm install

COPY db.ts index.ts version.json tsconfig.json ./

RUN npm run build

CMD ["node", "./build/index.js"]