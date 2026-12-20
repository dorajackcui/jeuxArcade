// Optional text input. Node 20+ only. No credentials are used in the HTML demo.
const brief = require('./prompt.js');
const {validate} = require('./figure.js');

async function direct(subject, request=fetch) {
  const key=process.env.OPENAI_API_KEY;
  if (!key) throw Error('请设置 OPENAI_API_KEY，或用 --brief 生成可复制的提示词。');
  const response = await request('https://api.openai.com/v1/responses',{
    method:'POST',
    headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
    body:JSON.stringify({
      model:process.env.OPENAI_MODEL||'gpt-4.1',store:false,
      input:brief(subject),text:{format:{type:'json_object'}}
    }),
    signal:AbortSignal.timeout(120000)
  });
  if (!response.ok) throw Error('模型请求未成功，HTTP '+response.status);
  const data=await response.json();
  const text=data.output?.flatMap(m=>m.content||[]).find(c=>c.type==='output_text')?.text;
  if (!text || data.status!=='completed') throw Error('模型没有返回完整的结构。');
  return validate(JSON.parse(text));
}

if (require.main===module) {
  const args=process.argv.slice(2);
  const onlyPrompt=args[0]==='--brief';
  const subject=args.slice(onlyPrompt?1:0).join(' ').trim();
  if (!subject) {
    console.error('node direct.cjs [--brief] "题材"');
    process.exitCode=1;
  } else if (onlyPrompt) console.log(brief(subject));
  else direct(subject).then(s=>console.log(JSON.stringify(s,null,2))).catch(e=>{
    console.error(e.message);
    process.exitCode=1;
  });
}
module.exports=direct;
