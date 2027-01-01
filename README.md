# Sharepoint XML schema to JSON Schema 

## Purpose
This is a demo API server listens incoming traffic from a SPfx plugin that sends Sharepoint Modern Page structure on publish.
When API gets a new SP Page it converts XML schema to JSON Schema that can be used in Future CMS React Front-End.

### Initial Setup
Rename setups/default.config.js to config.js and make changes according to your Future CMS React Front-End installation.

## Running the server
Requires Node.js 22.13 or newer.

```
npm start
```

The server listens on port 8080; set the `PORT` environment variable to change it.

The API is described in [api/openapi.yaml](api/openapi.yaml). Requests are validated against it by [express-openapi-validator](https://github.com/cdimascio/express-openapi-validator).

## Development
```
npm test
npm run lint
```
