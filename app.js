const entries = [
  ["시편 23편 1절","주님 안에서 부족함보다 채워 주시는 은혜를 먼저 바라보는 하루가 되기를 바랍니다."],
  ["잠언 3장 5~6절","모든 것을 다 이해하지 못해도 괜찮습니다. 오늘의 걸음을 주님께 맡기며 나아가 보세요."],
  ["이사야 41장 10절","두려움이 마음을 채울 때에도 혼자가 아니라는 사실을 기억하며 힘을 얻는 하루가 되기를 바랍니다."],
  ["마태복음 11장 28절","지친 마음을 잠시 내려놓고 쉼을 허락하시는 사랑을 떠올려 보세요."],
  ["빌립보서 4장 6~7절","걱정을 하나씩 기도로 바꾸며 마음에 평안이 머무는 하루가 되기를 바랍니다."],
  ["로마서 8장 28절","지금은 알 수 없는 일들 속에서도 선한 길로 이끄실 소망을 놓지 마세요."],
  ["시편 46편 1절","마음이 흔들리는 순간에도 피난처가 되어 주시는 분을 기억하세요."],
  ["요한복음 14장 27절","세상이 주는 것과 다른 평안이 오늘의 마음을 조용히 감싸기를 바랍니다."],
  ["갈라디아서 6장 9절","작은 선함과 성실함을 포기하지 않는 오늘이 되기를 바랍니다."],
  ["시편 121편 1~2절","어디를 바라보아야 할지 막막할 때, 도움의 근원을 다시 떠올려 보세요."],
  ["여호수아 1장 9절","새로운 일을 시작하는 오늘, 담대함을 가지고 한 걸음 내디뎌 보세요."],
  ["고린도전서 13장 4~7절","사랑은 거창한 말보다 오늘 건네는 작은 친절에서 시작됩니다."],
  ["시편 37편 5절","조급함을 내려놓고 오늘 할 수 있는 일을 성실히 해보세요."]
];
const now = new Date();
const start = new Date(now.getFullYear(),0,0);
const day = Math.floor((now-start)/86400000);
const item = entries[(day-1)%entries.length];
const dateText = new Intl.DateTimeFormat('ko-KR',{year:'numeric',month:'long',day:'numeric',weekday:'long'}).format(now);
document.getElementById('today').textContent = dateText;
document.getElementById('reference').textContent = item[0];
document.getElementById('reflection').textContent = item[1];
document.getElementById('day-number').textContent = `DAY ${day}`;

document.getElementById('save-wallpaper').addEventListener('click',()=>{
  const c=document.getElementById('wallpaper'),x=c.getContext('2d');
  x.fillStyle='#f4eee5';x.fillRect(0,0,1080,1920);
  x.fillStyle='#b18c69';x.font='bold 28px sans-serif';x.textAlign='center';x.fillText('A WORD FOR TODAY',540,500);
  x.fillStyle='#594638';x.font='bold 54px sans-serif';x.fillText('오늘의 말씀',540,610);
  x.fillStyle='#a48c76';x.font='32px sans-serif';x.fillText(item[0],540,790);
  x.fillStyle='#675343';x.font='42px sans-serif';
  wrapText(x,item[1],540,930,800,78);
  x.fillStyle='#a18e7c';x.font='25px sans-serif';x.fillText(dateText,540,1450);
  x.fillText('작은 말씀 하나가 오늘의 걸음에 빛이 되기를.',540,1530);
  const a=document.createElement('a');a.download='오늘의-말씀-배경화면.png';a.href=c.toDataURL('image/png');a.click();
});
function wrapText(ctx,text,cx,y,maxWidth,lineHeight){
  const words=[...text];let line='',lines=[];
  for(const ch of words){const test=line+ch;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=ch}else line=test}
  if(line)lines.push(line);lines.forEach((v,i)=>ctx.fillText(v,cx,y+i*lineHeight));
}
document.getElementById('share').addEventListener('click',async()=>{
  const text=`오늘의 말씀\n${item[0]}\n${item[1]}`;
  if(navigator.share){try{await navigator.share({title:'오늘의 말씀',text})}catch(e){}}
  else if(navigator.clipboard){await navigator.clipboard.writeText(text);alert('오늘의 말씀이 복사되었어요.')}
  else alert(text);
});
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
