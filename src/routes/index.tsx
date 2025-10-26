import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import {
  deleteCookie,
  getCookie,
  setCookie,
} from "@tanstack/react-start/server";

const getFooCookie = createServerFn({ method: "GET" }).handler(() => {
  return getCookie("x-foo");
});
const setFooCookie = createServerFn({ method: "POST" }).handler(() => {
  setCookie("x-foo", "bar", {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 30, // 30 days
    sameSite: "lax",
  });
});
const resetFooCookie = createServerFn({ method: "POST" }).handler(() => {
  deleteCookie("x-foo");
});

export const Route = createFileRoute("/")({
  loader: async ({ location }) => {
    const fromServerRoute = await fetch(new URL("/api", location.url)).then(
      (res) =>
        res.json() as Promise<{
          cookieHeader: string;
          cookieValue: string;
        }>
    );
    const fromServerFn = await getFooCookie();
    return { fromServerRoute, fromServerFn };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const json = Route.useLoaderData();

  return (
    <main>
      <h1>Hello world!</h1>
      <button
        onClick={async () => {
          await setFooCookie();
          window.location.reload();
        }}
      >
        Set Cookie Value
      </button>
      <button
        onClick={async () => {
          await resetFooCookie();
          window.location.reload();
        }}
      >
        Reset Cookie Value
      </button>
      <pre>{JSON.stringify(json, null, 2)}</pre>
    </main>
  );
}
