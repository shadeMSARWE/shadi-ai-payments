export default {
  async fetch(request, env) {
    if (request.method === "POST") {
      const body = await request.json();
      console.log("Webhook received:", body);
      return new Response(JSON.stringify({ status: "success", received: body }), {
        headers: { "Content-Type": "application/json" }
      });
    }
    return new Response(JSON.stringify({
      message: "Shadi AI Payments Worker is running!",
      status: "OK"
    }), {
      headers: { "Content-Type": "application/json" }
    });
  }
};