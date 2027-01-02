// Movement breaks: three to five minutes of play, for every age. Nothing is measured, and stopping early is fine.
{
const L=window.PL,{S,A,esc,save,btn,render,say,today,getCk,ding}=L;
// name, what to do, indoors only needs a little space (i) or is better outside (o)
const M=[['Dance to one song',['Put on a song you love.','Make up a move for the chorus and do it every time it comes back.','Freeze on the last note.'],'i'],
['The floor is lava',['Put down pillows or paper as safe stones.','Cross the room without touching the floor.','Move one stone and go back a new way.'],'i'],
['Animal parade',['Walk like a bear, hop like a frog, then waddle like a penguin.','Invent an animal nobody has seen.','Let someone guess what you are.'],'i'],
['Keep it up',['Blow up a balloon or roll up some socks.','Keep it off the floor with your hands, then elbows, then knees.','Laugh when it lands on your head.'],'i'],
['Color hunt',['Pick a color.','Find and touch five things that are that color, as fast or as slow as you like.','Pick a harder color.'],'i'],
['Slow motion race',['Race someone, or yourself, across the room.','The slowest one wins, and you may never stop moving.'],'i'],
['Space walk',['You are on the moon. Take big, floaty steps.','Plant a flag with one leg in the air.','Drift back to your ship.'],'i'],
['Shadow copy',['Stand in front of a mirror or a friend.','Copy every move. Then swap who leads.'],'i'],
['Sky stretch',['Reach up and pick five stars.','Curl up small like a seed.','Grow slowly into a tree and sway in the wind.'],'i'],
['Jump the river',['Lay two strings or sticks on the ground.','Jump over. Make the river a bit wider each time.','Stop when you get splashed.'],'o'],
['Chalk path',['Draw circles, zigzags and stars.','Hop, spin or tiptoe a different way on each shape.'],'o'],
['Explorer walk',['Go outside and take every turn you do not usually take.','Find something round, something red and something alive.','Come home and tell someone.'],'o']];
let on=false,n=-1;const pick=()=>{let k;do k=Math.floor(Math.random()*M.length);while(k==n&&M.length>1);n=k};
A.mv=()=>{on=!on;if(on)pick();render(true);if(on)document.getElementById('mvb')?.scrollIntoView({block:'nearest',behavior:'smooth'})};A.mvn=()=>{pick();render(true)};
A.mvd=()=>{const d=today(),first=!getCk(d).mv;on=false;save('checkins/'+d.slice(0,7),{[d]:{mv:true}});ding?.([523,659,784]);render(true);say(first?'Nice. That one laid a brick.':'Nice one.')};
const box=()=>!on?'':`<section class="box" id="mvb" style="margin-top:14px"><h2>${esc(M[n][0])}</h2><ol style="margin:0 0 12px;padding-left:20px">${M[n][1].map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${btn('mvd','That was fun','','p')} <button class="lk" data-a="mvn">Another one</button> <button class="lk" data-a="mus0">Music</button><p class="sm mut" style="margin:10px 0 0">A few minutes is plenty. Stop whenever you like${M[n][2]=='o'?', stay away from the road, and let a grown-up know where you are if you are a kid':', and clear some space first'}.</p></section>`;
const link=()=>`<button class="lk" data-a="mv" aria-expanded="${on}">${on?'Close':'Movement break'}</button>`;
window.PLMove={box,link,M};
}
