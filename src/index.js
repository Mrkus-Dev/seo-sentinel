"use strict";
const fs=require("node:fs");
const path=require("node:path");
const {parse}=require("./scan");
function audit(root,limit){
  const real=fs.realpathSync(root), results=[];
  function walk(dir){
    for(const ent of fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
      if(results.length>=limit)return;
      if(ent.isSymbolicLink()||[".git","node_modules"].includes(ent.name))continue;
      const f=path.join(dir,ent.name);
      if(ent.isDirectory())walk(f);
      else if(ent.isFile()&&/\.html?$/i.test(ent.name)){
        if(fs.statSync(f).size>2*1024*1024)throw Error("HTML file exceeds size limit");
        results.push({file:path.relative(real,f),checks:parse(fs.readFileSync(f,"utf8"))});
      }
    }
  }
  walk(real);return results;
}
function run(){
  const root=fs.realpathSync(process.env.GITHUB_WORKSPACE||process.cwd());
  const dir=fs.realpathSync(path.resolve(root,process.env["INPUT_PATH"]||"."));
  if(dir!==root&&!dir.startsWith(root+path.sep))throw Error("Path must stay within workspace");
  const limit=Number(process.env["INPUT_MAX-URLS"]||50);
  if(!Number.isInteger(limit)||limit<1||limit>1000)throw Error("Limit must be 1–1000");
  if(process.env.INPUT_URL)throw Error("Remote URL crawling is not implemented by this local edition");
  const results=audit(dir,limit);
  console.log(JSON.stringify(results,null,2));
  if(!results.length)throw Error("No HTML files found");
  if(process.env["INPUT_FAIL-ON-ERROR"]!=="false"&&results.some(r=>Object.values(r.checks).some(v=>!v)))process.exitCode=1;
}
module.exports={audit};
if(require.main===module){try{run()}catch(e){console.error(e.message);process.exitCode=1;}}
