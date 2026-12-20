import freshlol from "./assets/clients/fr3shlol.jpg";
import lomedyside from "./assets/clients/lomedyside.jpg";
import lomedy from "./assets/clients/lomedy.jpg";
import mugm from "./assets/clients/mugmv2.jpg";
import tae from "./assets/clients/taejon.jpg";
import zurluxe from "./assets/clients/zurluxe.jpg";
import luck from "./assets/clients/luck.jpg";
import mino from "./assets/clients/minotaur.jpg";
import { clientChannels } from "../shared/clientChannels.js";

export const clientsCheckedAt = "2026-12-20";
export const clientsPreviewEnabled = import.meta.env.VITE_CLIENTS_PREVIEW === "true";
const avatars = { MugmV2: mugm, Taejon: tae, Lomedy: lomedy, LomedySide: lomedyside, FR3shlol: freshlol, ZurIuxe: zurluxe, luckw: luck, Minotaurmc: mino };
export const clients = clientChannels.map(client => ({ ...client, avatar: avatars[client.handle] }));


