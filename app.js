const { useState } = React;

function BoxGame() {
  const [initial,setInitial]=useState("");
  const [boxes,setBoxes]=useState({a:0,b:0,c:0,d:0});
  const init=()=>{const n=parseInt(initial); if(isNaN(n)||n<=0)return; setBoxes({a:n,b:2*n,c:4*n,d:8*n});};
  const choice1=()=>setBoxes(({a,b,c,d})=>({a:a*2,b:b*2,c:c*2,d:d*2}));
  const choice2=()=>setBoxes(({a,b,c,d})=>({a:0,b:a+b,c:0,d:c+d}));
  const choice3=()=>setBoxes(({a,b,c,d})=>({a:0,b:a+b,c:0,d:c+d}));
  return (<div className="card">
    <label>Initial value</label>
    <input type="number" value={initial} onChange={e=>setInitial(e.target.value)} />
    <div className="controls">
      <button className="primary" onClick={init}>Initialize</button>
      <button className="secondary" onClick={()=>setBoxes({a:0,b:0,c:0,d:0})}>Reset</button>
    </div>
    <div className="grid" style={{marginTop:12}}>
      <div className="result">Box A (Violet): {boxes.a}</div>
      <div className="result">Box B (Orange): {boxes.b}</div>
      <div className="result">Box C (Green): {boxes.c}</div>
      <div className="result">Box D (White): {boxes.d}</div>
    </div>
    <div className="controls" style={{marginTop:12}}>
      <button className="primary" onClick={choice1}>Choice 1: Double all</button>
      <button className="primary" onClick={choice2}>Choice 2: Empty consecutive → push</button>
      <button className="primary" onClick={choice3}>Choice 3: Odd → Even</button>
    </div>
  </div>);
}
function App(){ return <BoxGame/>; }

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
