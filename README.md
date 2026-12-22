# ImageKit Upload Example

A Node.js example that accepts uploads through Express and Multer, sends them to ImageKit and uses Mongoose for post records.

## Getting started

```sh
npm install
npm start
```

Configure your own ImageKit credentials and MongoDB connection through local environment variables. The server listens on port 3000.

## Project files

- [Server entry point](server.js)
- [Express application](app.js)
- [ImageKit integration](src/services/imagekit.sevice.js)
