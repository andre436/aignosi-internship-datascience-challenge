FROM node:22-alpine
WORKDIR /app
COPY index.html paginas.js leitor.js slides.js app.js dados.js chat.js analise.py requirements.txt Flotacao-Aignosi.pptx server.cjs ./
COPY api/chat.js ./api/chat.js
ENV IN_CONTAINER=1
USER node
EXPOSE 8080
CMD ["node","server.cjs"]


