import {existsSync,readFileSync} from 'node:fs';import {resolve} from 'node:path';
function loadDotEnv(){const path=resolve(process.cwd(),'.env');if(!existsSync(path))return;for(const line of readFileSync(path,'utf8').split(/\r?\n/)){const trimmed=line.trim();if(!trimmed||trimmed.startsWith('#'))continue;const eq=trimmed.indexOf('=');if(eq<1)continue;const key=trimmed.slice(0,eq).trim();let value=trimmed.slice(eq+1).trim();if((value.startsWith('"')&&value.endsWith('"'))||(value.startsWith("'")&&value.endsWith("'")))value=value.slice(1,-1);process.env[key]??=value;}}
loadDotEnv();
const checks=[];const add=(name,ok,detail='')=>checks.push({name,ok,detail});
add('Node 22+',Number(process.versions.node.split('.')[0])>=22,process.version);
add('Minds key configured',Boolean(process.env.MINDS_BUILDER_API_KEY),process.env.MINDS_BUILDER_API_KEY?'live credentials present':'expected before final submission');
for(const [name,path] of [['local E2E','artifacts/local_e2e.json'],['Minds persistence','artifacts/minds_persistence_proof.json']]){if(!existsSync(path)){add(name,false,`${path} not generated yet`);continue}try{const x=JSON.parse(readFileSync(path,'utf8'));add(name,x.pass===true,`pass=${x.pass}`)}catch(e){add(name,false,String(e))}}
console.table(checks);const critical=checks.filter(x=>x.name!=='Minds key configured');if(critical.some(x=>!x.ok))process.exitCode=1;
