FROM node:20-alpine

# Instalar dependencias necesarias para Prisma y salud de red
RUN apk add --no-cache openssl libc6-compat

WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./
COPY prisma ./prisma/

# Instalar dependencias
RUN npm install

# Generar cliente Prisma
RUN npx prisma generate

# Copiar el resto del código (aunque se sobreescribirá con el volumen en dev)
COPY . .

# Exponer puerto
EXPOSE 3000

# Comando por defecto (sobreescrito en docker-compose)
CMD ["npm", "run", "dev"]
