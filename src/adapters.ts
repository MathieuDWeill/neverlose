import type { Platform } from "./types.js";
export interface IncomingAudienceEvent { viewerId:string;viewerName:string;platform:Platform;text:string;intent:string;creatorPromise?:string; }
export interface PlatformAdapter { platform:Platform; mode:"fixture"|"live"; describe():string; }
export class FixtureAdapter implements PlatformAdapter { constructor(public platform:Platform){} mode="fixture" as const; describe(){return `${this.platform} fixture adapter — deterministic demo data, never labeled live`;}}
export const adapters=[new FixtureAdapter("youtube"),new FixtureAdapter("discord")];
