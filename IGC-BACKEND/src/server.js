// src/server.js
import { app } from "./app.js";
import { env } from "./config/env.js";
import { dbHealthCheck } from "./config/db.js";

async function start() {
    try {
        await dbHealthCheck();
        console.log("✅ Database connected");
        app.listen(env.PORT, () => console.log(`✅ API running on http://localhost:${env.PORT}`));
    } catch (e) {
        console.error(`❌ Failed to start server: error connecting to database`, e);
        //  process.exit(1);
    }
    console.log("Server initialization complete");
}

start();
