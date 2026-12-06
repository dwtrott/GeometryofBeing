// Story 005: finite author-side rendezvous witness.
// Run: node world/meeting-score-001.js
// Local events are interleaved for enumeration, not a universal Lattice clock.
// This is not fluid simulation, a proof of consent, or a model of consciousness.
function verify() {
  let checks=0;
  const check=(condition,message)=>{if(!condition)throw new Error(message);checks++};
  const values=[null,0,1];
  const states=values.flatMap(a=>values.map(b=>[a,b]));
  const sides=[0,1];
  function step(state,event) {
    const next=[...state];
    if(event.kind==="join") {
      if(next.some(x=>x===null))return null;
      return {next:[null,null],output:[...next],feedback:[true,true]};
    }
    const i=event.side;
    if(event.kind==="offer") {
      if(next[i]!==null)return null;
      next[i]=event.value;
    } else if(event.kind==="withdraw"||event.kind==="expire") {
      if(next[i]===null)return null;
      next[i]=null;
    } else throw new Error("unknown event");
    return {next,output:null,feedback:[false,false]};
  }
  const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  let enabledJoins=0;
  for(const s of states) {
    const j=step(s,{kind:"join"});
    check(Boolean(j)===s.every(x=>x!==null),"join iff both offers pending");
    if(j) {
      enabledJoins++;
      check(equal(j.output,s),"join retains both boundary contributions");
      check(equal(j.next,[null,null]),"join consumes both");
      check(equal(j.feedback,[true,true]),"join sends two acknowledgements");
    }
    for(const i of sides) {
      for(const v of [0,1]) {
        const o=step(s,{kind:"offer",side:i,value:v});
        check(Boolean(o)===(s[i]===null),"offer requires empty cavity");
        if(o) {
          check(o.next[i]===v&&o.next[1-i]===s[1-i],"offer changes one cavity");
          check(o.output===null,"offer alone does not emit common work");
        }
      }
      for(const kind of ["withdraw","expire"]) {
        const w=step(s,{kind,side:i});
        check(Boolean(w)===(s[i]!==null),"release requires pending offer");
        if(w) {
          check(w.next[i]===null&&w.next[1-i]===s[1-i],"release changes one cavity");
          check(w.output===null,"release is not a common event");
          check(step(w.next,{kind:"join"})===null,"released offer cannot participate");
        }
      }
    }
  }
  function trace(events) {
    let s=[null,null];const outputs=[];
    for(const event of events) {
      const r=step(s,event);
      if(r){s=r.next;if(r.output!==null)outputs.push(r.output);}
    }
    return {state:s,outputs};
  }
  const offer=(side,value)=>({kind:"offer",side,value});
  const join={kind:"join"};
  const w={kind:"withdraw",side:0};
  check(equal(trace([offer(0,0),offer(1,1),join]).outputs,[[0,1]]),"ordinary meeting");
  check(equal(trace([offer(0,0),w,offer(1,1),join]).outputs,[]),"withdrawal before meeting prevents it");
  check(equal(trace([offer(0,0),offer(1,1),join,w]).outputs,[[0,1]]),"withdrawal cannot undo a completed event");
  check(equal(trace([offer(0,0),w,offer(1,1),offer(0,1),join]).outputs,[[1,1]]),"fresh offer enables a different meeting");
  check(equal(trace([offer(0,0),{kind:"expire",side:0},offer(1,1),join]).outputs,[]),"expiry prevents stale meeting");
  const paths=[[0,2,1],[1,2,0]];
  const boundary=path=>path[1]%2;
  check(!equal(paths[0],paths[1])&&boundary(paths[0])===boundary(paths[1]),"boundary observation need not encode path");
  return {states:states.length,enabledJoins,checks};
}
console.log(JSON.stringify(verify()));
