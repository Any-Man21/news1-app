import dns from "node:dns";

// On some Windows machines Node cannot read the system DNS settings and falls
// back to 127.0.0.1, where nothing answers. MongoDB's mongodb+srv:// address
// then fails with "querySrv ECONNREFUSED". Only in that exact case, use public
// DNS servers instead. Set DNS_SERVERS=1.2.3.4,5.6.7.8 to choose your own.
const servers = process.env.DNS_SERVERS?.split(",").map((s) => s.trim()).filter(Boolean) ?? ["1.1.1.1", "8.8.8.8"];

// Node can hold separate settings for its callback and promise APIs, and the
// MongoDB driver uses the promise one, so each is checked and set.
for (const api of [dns, dns.promises]) {
  const current = api.getServers();
  if (process.platform === "win32" && current.length === 1 && current[0] === "127.0.0.1") api.setServers(servers);
}
