import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { randomUUID } from "node:crypto";
import type { AudienceLoop, ContentItem, MatchResult, AuditEvent } from "./types.js";
const here = dirname(fileURLToPath(import.meta.url));
const seedPath = join(here, "../data/demo.json");
const runtimeDir = process.env.NEVERLOSE_DATA_DIR || join(here, "../runtime");
const statePath = join(runtimeDir, "state.json");
const seed = JSON.parse(readFileSync(seedPath, "utf8")) as {loops:AudienceLoop[]; content:ContentItem[]};
type Snapshot={loops:AudienceLoop[];content:ContentItem[];matches:MatchResult[];audit:AuditEvent[]};
export class MemoryStore {
  loops:AudienceLoop[]=[]; content:ContentItem[]=[]; matches:MatchResult[]=[]; audit:AuditEvent[]=[];
  constructor(){ this.load(); }
  private snapshot():Snapshot{return {loops:this.loops,content:this.content,matches:this.matches,audit:this.audit};}
  private persist(){mkdirSync(runtimeDir,{recursive:true});writeFileSync(statePath,JSON.stringify(this.snapshot(),null,2));}
  private load(){if(existsSync(statePath)){try{const s=JSON.parse(readFileSync(statePath,"utf8")) as Snapshot;this.loops=s.loops||[];this.content=s.content||[];this.matches=s.matches||[];this.audit=s.audit||[];return;}catch{}}this.reset();}
  log(type:string,detail:Record<string,unknown>,mode:AuditEvent["mode"]="system"){this.audit.unshift({id:randomUUID(),at:new Date().toISOString(),type,detail,mode});this.audit=this.audit.slice(0,150);this.persist();}
  reset(){this.loops=structuredClone(seed.loops);this.content=structuredClone(seed.content);this.matches=[];this.audit=[];this.log("demo.reset",{seedLoops:this.loops.length},"fixture");}
  addLoop(loop:AudienceLoop){this.loops.unshift(loop);this.log("loop.remembered",{loopId:loop.id,viewer:loop.viewerName,platform:loop.platform,intent:loop.intent},loop.sourceMode||"fixture");return loop;}
  addContent(content:ContentItem){this.content.unshift(content);this.log("content.published",{contentId:content.id,title:content.title,platform:content.platform},content.sourceMode||"fixture");return content;}
  setMatches(matches:MatchResult[]){this.matches=matches;const byLoop=new Map(matches.map(m=>[m.loopId,m]));for(const loop of this.loops){const m=byLoop.get(loop.id);if(m&&m.decision==="recommend"){loop.status="matched";loop.matchedContentId=m.contentId;loop.confidence=m.confidence;loop.whyNow=m.whyNow;}}this.log("matching.completed",{candidates:matches.length,recommended:matches.filter(m=>m.decision==="recommend").length},"system");}
  close(loopId:string){const l=this.loops.find(x=>x.id===loopId);if(!l)return null;l.status="closed";l.closedAt=new Date().toISOString();this.log("loop.closed",{loopId:l.id,viewer:l.viewerName,contentId:l.matchedContentId},"fixture");return l;}
  stats(){return {open:this.loops.filter(x=>x.status==="open").length,matched:this.loops.filter(x=>x.status==="matched").length,closed:this.loops.filter(x=>x.status==="closed").length,platforms:new Set(this.loops.map(x=>x.platform)).size};}
  export(){return this.snapshot();}
}
