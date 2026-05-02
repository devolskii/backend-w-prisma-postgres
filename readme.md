# Install packages

```sh
npm install
```

# Add `.env` file

There should be a local instance of postgreSQL running in your machine.
Add details in `.env` file:

```
DATABASE_URL="postgresql://<user>:<password>@localhost:<port>/<databasename>?schema=public"

PORT=<some_port>
```

You might need to run prisma migrate and generate, idk yet

# Run it

```sh
npm run dev
```
