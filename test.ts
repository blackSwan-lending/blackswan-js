import { BlackSwanClient } from "./src/client";

const client = new BlackSwanClient({
  network: "amoy",
  rpcUrl: process.env.RPC_URL || "YOUR_RPC_URL_HERE"
});

const wallet = "0x4EEA76237a91880B1c8B7a1c740610fFC0306EE4";

async function testSdk() {
  console.log("Testing BlackSwan SDK...\n");

  const hasSBT = await client.hasSoulboundToken(wallet);
  console.log("hasSoulboundToken:", hasSBT);
}

testSdk();