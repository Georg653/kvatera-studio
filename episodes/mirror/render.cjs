const fs=require('fs'), {spawnSync}=require('child_process')
process.chdir(__dirname)
const cuts=[[.054,6.17,1.065],[6.56,10.88,1.09],[11.115,13.98,1.05],[14.5,17.90,1.08],[18.1,22.94,1.065],[23.30,26.50,1.075],[26.64,28.50,1.025],[28.73,33.61,1.07],[33.74,35.71,1.045],[36,43.07,1.08],[43.32,48.17,1.085],[48.34,51.61,1.035]]
const map=t=>cuts.reduce((v,[a,b,r])=>v+Math.max(0,Math.min(t,b)-a)/r,0)
const end=Math.ceil(map(52)*25)/25
const audio=cuts.map(([a,b,r],i)=>{const d=(b-a)/r;return '[0:a]atrim=start='+a+':end='+b+',asetpts=PTS-STARTPTS,atempo='+r+',apad,atrim=duration='+d+',afade=in:d=0.005,afade=out:st='+(d-.008)+':d=0.008[seg'+i+']'}).join(';')+';'+cuts.map((_,i)=>'[seg'+i+']').join('')+'concat=n='+cuts.length+':v=0:a=1[a]'
if(spawnSync('ffmpeg',['-y','-loglevel','error','-i','voice.wav','-filter_complex',audio,'-map','[a]','cut7.wav'],{stdio:'inherit'}).status)process.exit(1)
console.log(end)
const {label,rect,event,tone:play,green,gold,white,red,fx,save}=require('./cut7-type.cjs')
const tone=(t,...args)=>play(map(t),...args)
const pair=(a,b,c,d,e,col=green,y=824,size=74)=>{label(a,c,d,y,size);label(b,c,e,y+85,Math.min(93,Math.round(1020/e.length)),col)}
pair(0,0.58,1.48,'Девушка решила','разобраться',white,821,63)
pair(1.5,2.38,3.23,'Почему в ванной','так холодно?', 'FFE29D',809,64)
label(3.26,4.44,'И случайно…',845,78)
label(4.44,6.45,'Площадь квартиры',773,59)
label(5.36,6.45,'×2',905,148,green,-5)
pair(6.65,7.37,8.57,'Саманта','из Нью-Йорка')
label(8.68,10.93,'В ванной постоянно',822,57)
label(9.61,10.93,'откуда-то дует',900,68,gold)
label(11.26,12.83,'Окон в помещении',863,60)
label(12.84,14.29,'Вообще нет',854,90,gold,-3)
label(14.62,16.07,'Немного поискав…',860,60)
pair(16.1,17.03,17.97,'Дует…','из зеркала')
label(18.14,19.04,'Снимает его',859,76)
pair(19.07,19.83,20.72,'Огромная дыра','в стене',gold,815,66)
label(21.04,23.04,'Какое-то помещение',874,54)
label(23.38,24.86,'Тоже в поисках',818,69)
pair(24.88,25.93,26.67,'Жилплощади','в Минске?',green,715)
label(26.9,28.61,'Наш бот',834,76)
label(28.86,30.06,'Так вот, Саманта…',855,60)
pair(30.07,30.9,31.82,'Никогда не смотрела','фильмов ужасов',gold,811,51)
label(32.06,32.8,'+ Молоток',965,71,white,0,354)
label(32.82,33.61,'+ Фонарик',930,74,green,0,354)
pair(33.88,34.75,35.9,'И благополучно','залезает внутрь',green,813,64)
label(36.09,37.41,'Целая квартира',856,68)
label(37.42,38.53,'3 спальни',852,93,green)
label(38.54,39.64,'Строительный мусор',859,52)
label(39.67,40.92,'И самое интересное…',862,50)
label(41.35,43.22,'Бутылка воды',861,78,gold)
pair(43.44,44.3,46.07,'Никаких соседей','не обнаружила',white,807,61)
pair(46.15,47.42,48.27,'А причину сквозняка','всё-таки нашла',green,811,51)
label(48.45,49.79,'В соседней квартире',846,51)
pair(49.8,50.92,51.68,'Забыли закрыть','окна',gold,801,65)

function pointer(a,b,x,y,angle){
 event(a,b,3,'{\\an5\\move('+x+','+(y-38)+','+x+','+y+',0,170)\\frz'+angle+'\\fad(60,80)\\bord3\\shad3\\1c&H'+gold+'&\\p1}m 0 0 l 16 0 16 89 43 64 54 76 8 120 -38 76 -27 64 0 89{\\p0}')
}


pointer(50.56,51.62,452,466,-40)


tone(20.37,110,.25,.115,31)
tone(43.86,114,.18,.065,45)
tone(5.35,154,.19,.105,47)
tone(19.07,112,.25,.13,40)

tone(41.46,816,.16,.038,806)
label(13.13,14.18,'???',370,91,gold,-10,470)
label(29.04,30.54,'Я бы уже съехал',344,54,gold,5)
rect(33.91,35.86,124,259,458,146,'171516','18')
label(33.92,35.86,'Залезть внутрь?',301,47)
label(33.98,34.51,'Нет',365,48,gold,0,461)
label(33.98,34.51,'Да',365,48,white,0,249)
rect(33.98,34.51,412,396,98,5,gold)
label(34.51,35.86,'Нет',365,48,white,0,461,false)
label(34.51,35.86,'Да',365,56,green,0,249)
rect(34.51,35.86,202,396,94,5,green)
tone(34.51,650,.11,.053,950)
save()
fs.writeFileSync('cut7.ass',fs.readFileSync('cut7.ass','utf8').replace(/0:00:(\d+\.\d+)/g,(_,n)=>'0:00:'+map(+n).toFixed(2).padStart(5,'0')).replaceAll('0,75,','0,52,').replaceAll('75,145,','52,108,'))
fs.writeFileSync('cut7.raw',Buffer.from(fx.buffer))
const scenes=[
[0,'H',13.28,.86],
[3.24,'P14',0,0,'crop=1480:2240:0:0'],
[6.56,'A',19.84,.93],
[12.78,'dog',0,0,''],
[14.44,'H',1.14,.59],
[18,'L',16.47,1.064],
[21.44,'L',22.68,.94],
[23.28,'M',0,0,''],
[26.64,'43270',1,1,'eq=brightness=-0.21'],
[28.8,'H',28.86,.8],
[30.8,'L',35.27,.73],
[33.74,'L',42.12,1.34],
[36.12,'H',51.04,.98],
[40.76,'H',46.9,.45],
[43.2,'A',37.94,.56],
[46.12,'H',48.06,.5],
[48.46,'P9',0,0,'crop=248:488:548:0']]
const args=[],filters=[]
scenes.forEach(([start,id,seek,speed,opt],i)=>{
 const next=scenes[i+1]?.[0]
 const n=Math.round((next?map(next):end)*25)-Math.round(map(start)*25)
 speed*=((next??51.84)-start)*25/n
 let name=id==='dog'?'../../assets/memes/24-dog.jpg':id==='A'?'abc.mp4':id==='H'||id==='L'?'hearst.mp4':id==='M'?'../../assets/photo/minsk.jpg':id.startsWith('P')?'77_'+id.slice(1)+'.jpg':'../../assets/video/'+id+'.mp4'
 args.push('-threads','1')
 if(speed)args.push('-ss',String(seek),'-t',String(n/25*speed+.17))
 args.push('-i',name)
 let f=''
 if(speed){
 let crop=id==='H'?'crop=308:548:490:142,':id==='L'?'crop=308:548:156:142,':id==='A'?'crop=194:346:222:8,':''
 if(start===6.56)crop='crop=152:270:252:88,'
 if(start===14.44)crop='crop=248:440:508:250,'
 if(start===46.12)crop='crop=308:548:490:142,'
 if(start===30.8||start===33.74){
  const diag=start===33.74
  const expr=['lum','cb','cr'].map(p=>{
   const r=p==='lum'?1:2, y=diag?'('+362/r+'+0.288*X)':String(385/r),h=(diag?19:14)/r
   const dist='(Y-'+y+')'
   const alpha='clip(('+h+'-abs('+dist+'))/'+(4/r)+',0,1)*clip(('+((diag?212:228)/r)+'-X)/'+(6/r)+',0,1)'
   const fill='lerp('+p+'(X,'+y+'-'+h+'),'+p+'(X,'+y+'+'+h+'),('+dist+'+'+h+')/'+(2*h)+')'
   return p+"='lerp("+p+"(X,Y),"+fill+","+alpha+")'"
  })
  crop+='geq='+expr.join(':')+":enable='"+(diag?'gte(n,58)':'lt(n,46)')+"',"
 }
 f=crop+'setpts=(PTS-STARTPTS)/'+speed+',fps=25,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,tpad=stop_mode=clone:stop_duration=1'+(opt?','+opt:'')
 }else{
 f=(opt?opt+',':'')+"scale=2160:3840:force_original_aspect_ratio=increase:flags=lanczos,crop=2160:3840,zoompan=z='"+(i%2?'1.16-0.15':'1+0.155')+"*on/"+n+"':x='(iw-iw/zoom)*0.51':y='(ih-ih/zoom)*0.37':d="+n+":s=1080x1920:fps=25"
 }
 filters.push('['+i+':v]'+f+',trim=end_frame='+n+',setsar=1,format=yuv420p,settb=1/25,setpts=N[s'+i+']')
})
const total=scenes.length
args.push('-i','../../assets/brand/logo.png','-i','cut7.wav','-f','f32le','-ar','44100','-i','cut7.raw')
filters.push('['+total+':v]crop=640:460,format=rgba,geq=r=\'r(X,Y)\':g=\'g(X,Y)\':b=\'b(X,Y)\':a=\'255*clip(49-hypot(max(abs(X-319.5)-271,0),max(abs(Y-229.5)-181,0)),0,1)\'[logo]')
filters.push(scenes.map((row,index)=>'[s'+index+']').join('')+'concat=n='+total+':v=1:a=0[rawbase]')
filters.push("[base][logo]overlay=x=220:y='632+max(0,1-(t-26.64)*6)*95':enable='between(t,26.64,28.76)',ass=cut7.ass:fontsdir=../../assets/brand,fade=out:st=51.63:d=0.2[out]".replaceAll('26.64',map(26.64)).replace('28.76',map(28.76)).replace('51.63',end-.21))
const cues=[[192,18.48,0,.51,.24],[1386,26.68,.43,.79,.28],[2842,32.76,.21,.35,.26],[196,51.31,0,.49,.2]]
cues.forEach(([asset,start,offset,length,volume],index)=>{
 args.push('-i','../../assets/sfx/'+asset+'.mp3')
 filters.push('['+(total+3+index)+':a]atrim=start='+offset+':duration='+length+',asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=mono,highpass=f=85,afade=in:d=0.012,afade=out:st='+(length-.07)+':d=0.07,volume='+volume+',adelay='+Math.round(map(start)*1000)+'[cue'+index+']')
})
filters.push('['+(total+1)+':a]['+(total+2)+':a][cue0][cue1][cue2][cue3]amix=inputs=6:duration=first:normalize=0,alimiter=limit=0.97:latency=1,apad=whole_dur='+end+'[audio]')
const clips=[
 ['../../assets/memes/02-6woq7y.jpg',20.38,21.43,'',484,468,120,947],
 ['../../assets/memes/05-cat-staring-7poe0j.png',43.86,46.1,'',1080,660,0,395]]
let stack='blanket'
const dogIndex=args.filter(v=>v==='-i').length
args.push('-i','../../assets/memes/23-cold.jpg')
filters.splice(filters.findIndex(v=>v.startsWith('[base][logo]')),0,"["+dogIndex+":v]scale=660:660:flags=lanczos,setsar=1,format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='255*clip(32-hypot(max(abs(X-330)-298,0),max(abs(Y-330)-298,0)),0,1)'[cold];[rawbase][cold]overlay=x='210+5*sin(78*t)':y='428+max(0,1-(t-1.94)*10)*100':enable='between(t,1.94,2.95)'[blanket]")
clips.forEach(([file,a,b,crop,w,h,x,y],k)=>{
 const j=args.filter(v=>v==='-i').length
 args.push('-i',file)
 let to=k===1?'base':'stage'+k
 const rise=k===1?'0':'max(0,1-(t-'+map(a)+')*10)*95'
 const f=k===1?'['+j+':v]scale=1080:660:flags=lanczos,setsar=1[duo];['+stack+'][duo]overlay=x=0:y=415:enable=\'between(t,'+map(a)+','+map(b)+')\'[base]':'['+j+':v]'+crop+'scale='+w+':'+h+':flags=lanczos,setsar=1,pad=iw+12:ih+12:6:6:white[st'+k+'];['+stack+'][st'+k+']overlay=x='+(x-6)+":y='"+(y-6)+'+'+rise+"':enable='gte(t,"+map(a)+")*lt(t,"+map(b)+")'["+to+"]"
 filters.splice(filters.findIndex(v=>v.startsWith('[base][logo]')),0,f)
 stack=to
})
fs.writeFileSync('cut7.txt',filters.join(';'))
const result=spawnSync('ffmpeg',['-loglevel','error','-y',...args,'-filter_complex_threads','4','-/filter_complex','cut7.txt','-map','[out]','-map','[audio]','-c:v','libx264','-preset','veryfast','-crf','16','-threads','6','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart','-t',String(end),'preview.mp4'],{stdio:'inherit'})
process.exit(result.status??1)












