#multi-stage
#------------------------------------------------------#
# Stage 1 : build
FROM node:20-alpine AS build

WORKDIR /app

# install pacakges and liberaries
COPY package*.json ./
RUN npm install

#compile ts to js
COPY tsconfig.json server.ts ./
COPY public ./public
RUN npm run build

#-------------------------------------------------------#
# Stage2 : run
FROM node:20-alpine
WORKDIR /app

#copy package
COPY package*.json ./
RUN npm install

#copy the output of stage 1
COPY --from=build /app/dist ./dist
COPY --from=build /app/public ./public

EXPOSE 8080

CMD ["npm", "start"]
