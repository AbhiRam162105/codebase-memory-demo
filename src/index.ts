import { verifyAuth } from "./auth.js";
import { createUser, getUser } from "./db.js";
import { withRetry } from "./retry.js";

async function main() {
  const auth = await verifyAuth("example-token");
  if (!auth.ok) {
    console.error("unauthorized");
    process.exit(1);
  }

  const user = await withRetry(() => createUser({ name: "Ada" }));
  const fetched = await getUser(user.id);

  console.log("created:", fetched);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
