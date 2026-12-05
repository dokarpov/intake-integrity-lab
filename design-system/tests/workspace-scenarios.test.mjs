// Run locally with node --test design-system/tests/workspace-scenarios.test.mjs
// Tests actual embedded pure reducer from the Framer source. No provider calls.
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
const source=readFileSync(new URL('../ProductWorkspace.tsx',import.meta.url),'utf8');
const core=readFileSync(new URL('../AcordeSystem.tsx',import.meta.url),'utf8');
const engine=source.slice(source.indexOf('const scenarioFixtures='),source.indexOf('const label:'));
const preview=source.slice(source.indexOf('function previewRun'),source.indexOf('const css=')).replace(/f:any,mode:string/g,'f,mode').replace(/type:string,field\?:string,value\?:any/g,'type,field,value');
const {scenarioFixtures,initialRun,allowedRun,transitionRun,previewRun}=new Function(engine+preview+';return {scenarioFixtures,initialRun,allowedRun,transitionRun,previewRun}')();
const f=scenarioFixtures[0], e=(field,value)=>({type:'edit',field,value}),run=(f,a)=>a.reduce((s,x)=>transitionRun(s,x,f),initialRun(f));
const valid=(f,d='link')=>[{type:'claim'},e('decision',d),e('reason','Independent review'),e('candidate',f.candidates[0]?.id||''),e('verified',true),e('consent',true),{type:'preview'},{type:'commit'}];
test('embedded reducer parity',()=>assert.equal(core.slice(core.indexOf('function initialRun'),core.indexOf('const scenarioLabels')).trim(),source.slice(source.indexOf('function initialRun'),source.indexOf('const label:')).trim()));
test('valid confirmation',()=>assert.ok(run(f,valid(f).slice(0,-1)).confirm));
test('candidate change invalidates verification, consent and confirmation',()=>{let s=run(f,valid(f).slice(0,-1));s=transitionRun(s,e('candidate',f.candidates[1].id),f);assert.ok(!s.verified&&!s.consent&&!s.confirm&&!allowedRun(s,f));assert.equal(transitionRun(s,{type:'commit'},f).stage,'review')});
test('invalid edit inputs are rejected',()=>{const s=run(f,valid(f).slice(0,-1));for(const a of [e('candidate','INVALID'),e('verified','yes'),e('reason','a'.repeat(1001))])assert.equal(transitionRun(s,a,f),s)});
test('hold resumes only with fresh review',()=>{let s=run(f,valid(f,'clarify'));s=transitionRun(s,{type:'resume'},f);assert.ok(s.stage==='review'&&!s.claimed&&!s.verified&&!s.candidate&&s.version===2)});
test('no candidate means no link',()=>assert.equal(run(scenarioFixtures[2],valid(scenarioFixtures[2])).stage,'review'));
test('matching off requires consent',()=>assert.equal(run(scenarioFixtures[3],valid(scenarioFixtures[3],'create').filter(x=>x.field!=='consent')).stage,'review'));
test('rejection does not queue delivery',()=>assert.equal(run(f,valid(f,'reject')).stage,'rejected'));
for(const [id,stage] of [['stale','stale'],['lease','stale'],['forbidden','denied'],['lost','unknown'],['retry','retry'],['failed','failed']])test('auto preview '+id,()=>assert.equal(previewRun(scenarioFixtures.find(x=>x.id===id),'auto').stage,stage));
test('lost acknowledgement blocks blind retry and reconciles existing receipt',()=>{const x=scenarioFixtures[7];let s=previewRun(x,'auto');assert.equal(transitionRun(s,{type:'retry'},x),s);s=transitionRun(s,{type:'reconcile'},x);assert.ok(s.stage==='delivered'&&s.attempts===1)});
test('controlled retry preserves idempotency key and prevents double delivery',()=>{const x=scenarioFixtures[8];let s=previewRun(x,'auto');const key=s.key;s=transitionRun(s,{type:'retry'},x);s=transitionRun(s,{type:'deliver'},x);assert.ok(s.stage==='delivered'&&s.attempts===2&&s.key===key);assert.equal(transitionRun(s,{type:'deliver'},x),s)});
