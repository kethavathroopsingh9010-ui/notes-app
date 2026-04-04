FROM node:18-slim

WORKDIR /app

# Copy all files into /app
COPY . .

# Move files out of 'app' subfolder if they are there
RUN if [ -d "app" ]; then cp -r app/* ./; fi

RUN npm install

EXPOSE 3000

CMD ["node", "server.js"]
