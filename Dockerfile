FROM node:22-slim

WORKDIR /app

# Dependencias primero (aprovecha la cache de capas)
COPY package.json ./
RUN npm install --include=optional

# Codigo fuente
COPY . .

# Compila durante el build (descarga y cachea el compilador de Solidity)
RUN npx hardhat compile

# Por defecto ejecuta las pruebas
CMD ["npx", "hardhat", "test"]
