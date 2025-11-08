import { AbiEvent, createPublicClient, http } from "viem";
import { syncDossiers } from "../src/syncing.js";
import 'dotenv/config';
import { statusNetworkSepolia, statusSepolia } from "viem/chains";
import { writeFile } from "fs/promises";
import { dossierV2Address } from "../src/constants.js";
const statusRpcUrl = process.env.STATUS_RPC_URL
console.log({ statusRpcUrl })
const syncDossiersJson = process.env.SYNCED_DOSSIERS_JSON as string
console.log({ syncDossiersJson })
const chunkSize = 200n
const publicClient = createPublicClient({
    chain: statusSepolia,
    transport: http(statusRpcUrl),
});

import { dossierV2Abi } from "../src/dossierV2.abi.js"
const eventName = "FileHashAdded"
const eventAbi = dossierV2Abi.find((item) => item.type === 'event' && item.name === eventName);
console.log({ eventAbi })
const events = await publicClient.getLogs({
    address: dossierV2Address,
    event: eventAbi,
    args: {},
    fromBlock: 12361400n,
    toBlock: undefined
});
console.log({ events })
const dossiers = await syncDossiers(publicClient, chunkSize)
await writeFile(syncDossiersJson, JSON.stringify(dossiers))