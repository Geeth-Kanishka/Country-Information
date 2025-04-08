FROM node:20
WORKDIR /app
COPY . .
RUN npm install
ENV PORT=3001
EXPOSE 3001
RUN npm run build
CMD ["npm", "start"]