export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (request.method === "POST" && url.pathname === "/add") {
      try {
        const { a, b } = await request.json();
        const sum = Number(a) + Number(b);
        return new Response(JSON.stringify({ message: "success", sum }), {
          headers: { "content-type": "application/json" },
        });
      } catch (e) {
        return new Response(JSON.stringify({ message: "error", error: e.message }), {
          status: 400,
          headers: { "content-type": "application/json" },
        });
      }
    }

    return new Response(JSON.stringify({ message: "not found" }), {
      status: 404,
      headers: { "content-type": "application/json" },
    });
  },
};
