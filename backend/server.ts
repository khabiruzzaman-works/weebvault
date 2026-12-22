import app from "./app.ts";
import variables from "./config/ENV_VARIABLES.ts";
import connect_to_db from "./config/mongodb.ts";

try {
 await connect_to_db();
  Bun.serve({
    port: variables.PORT,
    fetch: app.fetch,
  });
  console.log(`Bun server is running on port ${variables.PORT}`);
} catch (error) {
  console.log(`server is faild due to : ${error}`);
  process.exit(1);
}
