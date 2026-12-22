"""Smoke test: plays whole runs in the real page on a build. usage: smoke.py <file:///...html> [quick]"""
import sys,asyncio,json; sys.path.insert(0,'/home/claude/lq_audit/tools'); import lq
U=sys.argv[1]
RUN="""async([i,mode,p])=>{ LQ.start(i,mode); const r=R; let cards=0,n=0,guard=0,kinds={}; const T0=G.t;
 while(R===r&&guard++<9000){ cardAt=-1e9; const b=modal.classList.contains('on')&&modal.querySelector('[data-act=taught],[data-act=rshow],[data-act="rsay"][data-arg="1"]');
  if(b){cards++;b.click();continue;} if(modal.querySelector('.res')) break;
  if(modal.classList.contains('on')){ const any=modal.querySelector('.go,[data-act]'); kinds['card:'+(any?any.dataset.act:'?')]=1; if(guard%50==0&&any) any.click(); }
  if(r.state==='hold'&&r.gate){const g=r.gate,ok=Math.random()<p; const w=[0,1,2].filter(x=>x!==g.q.ci&&x!==g.cut); n++; LQ.steer((ok?g.q.ci:w[0])-1); }
  else if(r.state==='shown'&&!r.ok){LQ.ff(.8);LQ.steer(0);}
  const st=r.steps&&r.steps[r.si]; if(st) kinds[st.t]=1;
  LQ.ff(.1); }
 const res=modal.querySelector('.res');
 return {done:!!res,secs:Math.round(G.t-T0),cards,signs:n,guard,steps:r.steps?r.steps.length:0,kinds:Object.keys(kinds).join(','),txt:res?res.innerText.replace(/\\s+/g,' ').slice(0,90):''}; }"""
async def main():
    bad=0
    for sv in ['new','mid','full']:
        p,b,ctx,pg,errs=await lq.open_game(U,393,852,1,save=lq.load(sv)); await pg.evaluate("()=>{save.tut=5;save.wn=99;try{save.wn12=1}catch(e){}}")
        jobs={'new':[(0,False,1),(1,False,.5)],'mid':[(11,False,.9),(12,False,.4),(0,'warm',.9)],'full':[(4,False,.9),(24,False,.9),(26,False,.6),(29,False,.9),(0,'warm',.9),(5,'bright',1),(0,'journey',.9)]}[sv]
        if 'quick' in sys.argv: jobs=jobs[:2]
        for (i,m,pp) in jobs:
            try: r=await asyncio.wait_for(pg.evaluate(RUN,[i,m,pp]),timeout=120)
            except Exception as e: r={'done':False,'err':str(e)[:150]}
            ok=r.get('done'); bad+=0 if ok else 1
            print(('ok  ' if ok else 'FAIL'),sv,i,m,pp,json.dumps(r)[:330])
            await pg.evaluate("()=>{try{card('')}catch(e){};try{showTitle()}catch(e){}}"); await pg.wait_for_timeout(200)
        s=await pg.evaluate("(()=>{const s=LQ.save();return {stars:(s.stars||[]).reduce((a,b)=>a+(b||0),0),words:Object.keys(s.mi||{}).length,sparks:s.sparks}})()")
        print('   save after',sv,s,'ERRS',errs); bad+=len(errs); await lq.close(p,b)
    print('SMOKE', 'PASS' if not bad else 'PROBLEMS %d'%bad)
asyncio.run(main())
