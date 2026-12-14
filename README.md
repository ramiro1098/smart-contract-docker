# Smart Contract en contenedor Docker

**Imagen en Docker Hub:** https://hub.docker.com/r/nando1098/smart-contract-docker  
**Descargar:** `docker pull nando1098/smart-contract-docker:1.0`

Contrato inteligente `SimpleStorage` (Solidity 0.8.24) con **Hardhat**, empaquetado en Docker para obtener un entorno reproducible.

## Estructura

```
.
|-- contracts/SimpleStorage.sol   # Contrato
|-- test/SimpleStorage.test.js    # Pruebas (Mocha/Chai)
|-- scripts/deploy.js             # Script de despliegue (red local de Hardhat)
|-- hardhat.config.js
|-- package.json                  # Dependencias
|-- Dockerfile
|-- evidencia/                    # Capturas de build, pruebas y push
`-- README.md
```

## Requisitos
- Docker instalado
- Cuenta en Docker Hub (solo para publicar la imagen)

## Construir la imagen

```bash
docker build -t nando1098/smart-contract-docker:1.0 .
```

## Ejecutar pruebas (comando por defecto)

```bash
docker run --rm nando1098/smart-contract-docker:1.0
```

## Ejecutar el despliegue en la red local

```bash
docker run --rm nando1098/smart-contract-docker:1.0 npx hardhat run scripts/deploy.js
```

## Publicar en Docker Hub

```bash
docker login
docker push nando1098/smart-contract-docker:1.0
```

## Descargar y usar la imagen publicada

```bash
docker pull nando1098/smart-contract-docker:1.0
docker run --rm nando1098/smart-contract-docker:1.0
```

## Seguridad
El repositorio no contiene credenciales, llaves privadas ni informacion sensible.
