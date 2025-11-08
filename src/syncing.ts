// @TODO queryEventInChunks should be a standalone package
import { queryEventInChunks } from "@warptoad/gigabridge-js/viem-utils"
import { getContract, PublicClient, toHex } from "viem"
import { dossierV2Address, Dossier, SyncedHashes } from "./constants.js";
import { dossierV2Abi } from "./dossierV2.abi.js";

export const deploymentBlock = 12360434n//940333n;
export async function syncDossiers(publicClient: PublicClient, chunkSize: bigint, preSyncedHashes?: SyncedHashes) {
    // TODO check logic here. are we sure that we don't skip a block?
    const currentBlock = await publicClient.getBlockNumber()
    const startBlock = preSyncedHashes ? BigInt(preSyncedHashes.endBlock) : deploymentBlock
    console.log("syncing", { startBlock, endBlock: currentBlock })
    const eventName = "FileHashAdded"
    const contract = getContract({
        abi: dossierV2Abi,
        client: publicClient,
        address: dossierV2Address
    })

    const events = await queryEventInChunks({
        publicClient: publicClient,
        contract: contract,
        eventName: eventName,
        //eventFilterArgs,
        firstBlock: startBlock,
        lastBlock: currentBlock,
        // reverseOrder,
        // maxEvents,
        chunkSize: chunkSize,
    })
    console.log({events})
    const dossiers = events.map((event) => {
        return {
            dossierId: toHex(event.args.dossierId),
            fileHash: event.args.fileHash,
            user: event.args.user
        } as Dossier
    })
    const syncedHashes = {
        dossiers: preSyncedHashes ? [...preSyncedHashes.dossiers, ...dossiers] : dossiers,
        startBlock: toHex(preSyncedHashes ? preSyncedHashes.startBlock : startBlock),
        endBlock: toHex(currentBlock)
    } as SyncedHashes
    return syncedHashes
}