
// @TODO import from package 
import { Address, GetContractReturnType, Hex, PublicClient, WalletClient } from "viem";
import {dossierV2Abi} from "./dossierV2.abi.js"
// @TODO import from package 
export const dossierV2Address = "0x671f15e4bAF8aB59FA4439b5866E1Ed048ca79e0"

export interface SyncedHashes {
    dossiers:Dossier[],
    startBlock:Hex,
    endBlock:Hex
}

export interface Dossier {
    user: Address;
    dossierId: Hex;
    fileHash: string;
}
export type CanaryDossierV2 = GetContractReturnType<typeof dossierV2Abi, Required<{ public?: PublicClient; wallet?: WalletClient; }>>