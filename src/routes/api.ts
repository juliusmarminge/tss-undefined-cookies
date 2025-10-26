import { createFileRoute } from "@tanstack/react-router";
import { json } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";

export const Route = createFileRoute("/api")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const cookieHeader = request.headers.get("cookie");
        const cookieValue = getCookie("x-foo") ?? null;

        console.log(cookieHeader, cookieValue);

        return json({ cookieHeader, cookieValue });
      },
    },
  },
});
