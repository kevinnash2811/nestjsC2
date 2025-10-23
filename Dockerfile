# Base image
FROM node:18

# GIT
# RUN apt-get update -y
# RUN apt-get install git -y
# Create app directory
WORKDIR /usr/src/app

# A wildcard is used to ensure both package.json AND package-lock.json are copied
COPY package*.json ./

RUN npm cache clean -f
RUN npm config set registry https://registry.npmjs.org/
RUN npm set strict-ssl false
# Install app dependencies
RUN npm install

# RUN git config --global user.email "ktorrez@hansa.com.bo"
# RUN git config --global user.name "ktorrez"

# Bundle app source
COPY . .

# Creates a "dist" folder with the production build
RUN npm run build

# ENV NODE_ENV=production

# Start the server using the production build
CMD [ "node", "dist/main.js" ]