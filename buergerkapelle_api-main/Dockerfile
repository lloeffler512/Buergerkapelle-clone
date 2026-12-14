FROM node:14.15.4
WORKDIR /usr/src/app
# Create app directory
COPY package*.json ./
# Install app dependencies
# A wildcard is used to ensure both package.json AND package-lock.json are copied
# where available (npm@5+)
RUN npm install
RUN npm install express cors mongoose body-parser fs
# If you are building your code for production
# RUN npm ci --only=production

# Bundle app source
COPY . .

EXPOSE 8443

CMD [ "node", "server.js" ]