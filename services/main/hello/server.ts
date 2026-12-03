// Ship path test: listens on 127.0.0.1 only, like flisk-code does today.
Bun.serve({ hostname: '127.0.0.1', port: 3000, fetch: () => new Response('hello from a 127.0.0.1-only server\n') });
console.log('listening on 127.0.0.1:3000');
