export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const code = url.searchParams.get("code");

  const ghHost = "https://" + "github.com";

  if (!code) {
    const redirectUrl = `${ghHost}/login/oauth/authorize?client_id=${env.GITHUB_CLIENT_ID}&scope=repo,user`;
    return Response.redirect(redirectUrl, 302);
  }

  const response = await fetch(`${ghHost}/login/oauth/access_token`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
    }),
  });

  const result = await response.json();
  const content = result.error
    ? `authorization:github:error:${JSON.stringify(result)}`
    : `authorization:github:success:${JSON.stringify({ token: result.access_token, provider: "github" })}`;

  return new Response(
    `<!doctype html><html><body><script>
      (function() {
        function receiveMessage(e) {
          window.opener.postMessage('${content}', e.origin);
        }
        window.addEventListener("message", receiveMessage, false);
        window.opener.postMessage("authorizing:github", "*");
      })();
    </script></body></html>`,
    { headers: { "content-type": "text/html;charset=UTF-8" } }
  );
}
