import freshlol from "./assets/clients/fr3shlol.jpg";
import lomedyside from "./assets/clients/lomedyside.jpg";
import lomedy from "./assets/clients/lomedy.jpg";
import mugm from "./assets/clients/mugmv2.jpg";
import tae from "./assets/clients/taejon.jpg";
import { clientChannels } from "../shared/clientChannels.js";

// Public, rounded fallback counts verified through the YouTube API on 2026-12-03.
export const clientsCheckedAt = "2026-12-03";
export const clientsPreviewEnabled = import.meta.env.VITE_CLIENTS_PREVIEW === "true";
const avatars = { MugmV2: mugm, Taejon: tae, Lomedy: lomedy, LomedySide: lomedyside, FR3shlol: freshlol };
export const clients = clientChannels.map(client => ({ ...client, avatar: avatars[client.handle] }));


