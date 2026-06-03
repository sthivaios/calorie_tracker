FROM node:20-alpine

RUN npm install -g pnpm
RUN apk add --no-cache postgresql-client

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN pnpm install

COPY . .

RUN pnpm dlx prisma generate

RUN pnpm build

COPY entrypoint.sh .
RUN chmod +x entrypoint.sh

ENTRYPOINT ["./entrypoint.sh"]

EXPOSE 3000

CMD ["pnpm", "start"]