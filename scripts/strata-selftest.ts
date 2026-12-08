import assert from 'node:assert/strict';
import { resolveStrataModel, strataTurn } from '../src/server/strata.ts';
async function main(){
  delete process.env.STRATA_MODEL; delete process.env.STRATA_API_KEY; delete process.env.STRATA_BASE_URL;
  const mock = (async (url:any, init:any) => {
    assert.equal(init.redirect,'error');
    if(String(url).endsWith('/models')) return Response.json({data:[{id:'qwen4-test'}]});
    const body=JSON.parse(init.body);
    assert.equal(body.model,'qwen4-test'); assert.equal(body.stream,false);
    if(body.messages.some((m:any)=>m.role==='tool')){
      assert.equal(body.messages.at(-1).tool_call_id,'call_1');
      return Response.json({choices:[{message:{content:'Test answer'}}]});
    }
    assert.equal(body.tools[0].function.name,'web_search');
    return Response.json({choices:[{message:{content:null,tool_calls:[{id:'call_1',type:'function',function:{name:'web_search',arguments:'{"query":"test"}'}}]}}]});
  }) as typeof fetch;
  const model=await resolveStrataModel(mock);
  const messages:Record<string,unknown>[]=[{role:'user',content:'test'}];
  const tools=[{name:'web_search',description:'search',parameters:{type:'object'}}];
  const signal=new AbortController().signal;
  const turn=await strataTurn(model,messages,tools,signal,mock);
  assert.equal(turn.calls[0].function.name,'web_search');
  messages.push({role:'assistant',content:null,tool_calls:turn.calls},{role:'tool',tool_call_id:'call_1',content:'mock result'});
  assert.equal((await strataTurn(model,messages,tools,signal,mock)).text,'Test answer');
  await assert.rejects(resolveStrataModel((async()=>{throw Error('offline')}) as typeof fetch),/nicht erreichbar/);
  process.env.STRATA_BASE_URL='https://example.com/v1';
  await assert.rejects(strataTurn(model,messages,tools,signal,mock),/loopback/);
  console.log('Strata transport: 4 checks passed (mock, no model installed)');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
