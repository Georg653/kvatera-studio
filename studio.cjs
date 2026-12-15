const fs=require('node:fs'),path=require('node:path'),{execFileSync:run}=require('node:child_process')
process.chdir(__dirname)
const [command,slug]=process.argv.slice(2)
const read=f=>fs.readFileSync(f,'utf8')
const write=(f,data)=>fs.writeFileSync(f,data)
const json=f=>JSON.parse(read(f))
const db=json('catalog.json')
const probe=f=>JSON.parse(run('ffprobe',['-v','error','-show_entries','format=duration:stream=codec_type,width,height,duration','-of','json',f]))
const ff=(...args)=>run('ffmpeg',['-v','error','-y',...args],{stdio:'inherit'})
const check=(condition,message)=>{if(!condition)throw Error(message)}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const dir='episodes/'+slug
if(['new','qa','draft'].includes(command))check(/^[a-z0-9][a-z0-9-]{0,60}$/.test(slug||''),'Укажи название латиницей через дефис')
if(command==='new'){
 check(!fs.existsSync(dir),'Папка уже есть. Продолжи работу в ней.')
 fs.mkdirSync(dir+'/media',{recursive:true})
 write(dir+'/media/README.md','Сложи сюда файлы конкретного сюжета. Приватные выгрузки держи в private/.')
 write(dir+'/README.md','# '+slug+'\n\nСтадия — поиск\n\n## Зацепка и вопрос зрителя\n\n## Что точно произошло\n\n## Что со слов автора\n\n## Что не подтвердилось\n\n## Развязка\n\n## Следующее действие\n\n## Правки и версии\n')
 write(dir+'/sources.csv','file,url,author,date,checked_at,source_in,source_out,what_is_visible,rights,used_at\n')
 write(dir+'/script.md','# Чистовой текст для записи\n\n')
 write(dir+'/board.csv','time_in,time_out,voice,visual,source,source_in,caption,sfx,notes\n')
 write(dir+'/timeline.json',JSON.stringify({voice:'voice.wav',shots:[],captions:[],ad:null},null,2))
 console.log(dir)
}else if(command==='check'){
 for(const bin of ['ffmpeg','ffprobe'])console.log(run(bin,['-version']).toString().split('\n')[0])
 const filters=run('ffmpeg',['-hide_banner','-filters']).toString()
 for(const f of ['ass','atempo','geq','zoompan'])check(filters.includes(' '+f+' '),'Нет фильтра '+f)
 check(run('ffmpeg',['-hide_banner','-encoders']).toString().includes('libx264'),'Нужен libx264')
 const paths=new Set()
 for(const row of db){
  for(const key of ['name','poster'])check(fs.statSync(row[key]).size>0,'Пустой файл '+row[key])
  check(!paths.has(row.name),'Дубликат '+row.name);paths.add(row.name)
 }
 for(const f of ['assets/brand/Etude-Noire-Bold.ttf','assets/brand/title.ass','references/shampoo.mp4','references/landlord.mp4','episodes/mirror/render.cjs','index.html'])check(fs.existsSync(f),f)
 const demo=probe('episodes/mirror/preview.mp4')
 check(demo.streams.some(x=>x.width===1080&&x.height===1920)&&demo.streams.some(x=>x.codec_type==='audio')&&Math.abs(demo.format.duration-45.56)<.05,'Проверь эталон')
 console.log(db.length+' материалов. Эталон 1080×1920, 45.56 с. Проверка пройдена.')
}else if(command==='gallery'){
 const cards=db.map(r=>{
 const file=esc(r.name)
 const media=file.endsWith('.mp4')?'<video preload="none" playsinline controls poster="'+esc(r.poster)+'" src="'+file+'"></video>':/\.(wav|mp3)$/.test(file)?'<audio controls preload="none" src="'+file+'"></audio>':'<a href="'+file+'"><img loading="lazy" src="'+file+'" alt=""></a>'
 return '<article data-tag="'+esc(r.tag)+'"><section>'+media+'</section><div><small>'+esc(r.tag)+'　'+esc(r.duration)+'</small><h3>'+esc(r.title)+'</h3><a href="'+file+'">'+file+'</a><p>'+esc(r.note)+'</p>'+(/^https:\/\//.test(r.url)?'<a href="'+esc(r.url)+'">Источник ↗</a>':'')+'</div></article>'
 }).join('')
 write('index.html',read('tools/gallery.html').replace('<!--CARDS-->',cards))
}else if(command==='qa'){
 const file=dir+'/preview.mp4',info=probe(file)
 const v=info.streams.find(x=>x.codec_type==='video'),a=info.streams.find(x=>x.codec_type==='audio')
 check(v&&a&&v.width===1080&&v.height===1920&&Math.abs(a.duration-v.duration)<.09,'Проверь размер и синхрон')
 ff('-i',file,'-vf','fps=2,scale=120:214,tile=10x'+Math.ceil(info.format.duration/5),'-frames:v','1',dir+'/review.jpg')
 ff('-i',file,'-vn','-ar','24000','-b:a','64k',dir+'/review.mp3')
 console.log(info.format.duration+' с. Проверь review.jpg, review.mp3 и сам MP4')
}else if(command==='draft'){
 process.chdir(dir)
 const {voice,shots,captions,ad}=json('timeline.json')
 check(shots.length&&shots[0].at===0,'Начни shots с нуля')
 const length=Number(probe(voice).format.duration)
 const args=[],filters=[]
 shots.forEach(({at,file,from=0,x=.5},i)=>{
  const until=shots[i+1]?.at??length,frames=Math.round(until*25)-Math.round(at*25)
  check(frames>0&&until<=length&&x>=0&&x<=1&&from>=0,'Проверь сцену '+i)
  const still=/\.(jpg|jpeg|png|webp)$/i.test(file)
  if(still)args.push('-loop','1','-framerate','25')
  else {
   check(Number(probe(file).format.duration)+.05>=from+frames/25,'Слишком короткий фрагмент '+file)
   args.push('-ss',String(from))
  }
  args.push('-threads','1','-t',String(frames/25+.1),'-i',file)
  filters.push('['+i+':v]fps=25,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920:(iw-ow)*'+x+':(ih-oh)/2,setsar=1,format=yuv420p,tpad=stop_mode=clone:stop_duration=0.1,trim=end_frame='+frames+',settb=1/25,setpts=N[v'+i+']')
 })
 const clock=s=>'0:'+String(Math.floor(s/60)).padStart(2,'0')+':'+(s%60).toFixed(2).padStart(5,'0')
 let ass=read('../../assets/brand/title.ass')
 const line=(a,b,t,y,size,col)=>{
  check(a>=0&&b>a&&b<=length+.05&&!/[{}\\\r\n]/.test(t),'Проверь титр '+t)
  ass+='Dialogue: 2,'+clock(a)+','+clock(b)+',Title,,0,0,0,,{\\an5\\pos(354,'+y+')\\fs'+size+'\\bord4\\shad4\\1c&H'+col+'&\\fad(60,40)}'+t+'\n'
 }
 for(const [a,b,t,accent] of captions){
  line(a,b,t,accent?807:850,Math.min(76,Math.floor(990/t.length)),'FFFFFF')
  if(accent)line(a,b,accent,894,Math.min(83,Math.floor(990/accent.length)),'96FF7C')
 }
 const n=shots.length
 args.push('-i',voice)
 filters.push(shots.map((_,i)=>'[v'+i+']').join('')+'concat=n='+n+':v=1:a=0[base]')
 if(ad){
  args.push('-i','../../assets/brand/logo.png')
  line(ad[0],ad[1],'Наш бот',834,76,'FFFFFF')
  filters.push('['+(n+1)+":v]crop=640:460,format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='255*clip(49-hypot(max(abs(X-319.5)-271,0),max(abs(Y-229.5)-181,0)),0,1)'[logo]")
  filters.push("[base][logo]overlay=220:632:enable='between(t,"+ad[0]+","+ad[1]+")'[branded]")
 }
 write('draft.ass',ass)
 filters.push((ad?'[branded]':'[base]')+'ass=draft.ass:fontsdir=../../assets/brand[out]')
 write('draft.txt',filters.join(';'))
 ff(...args,'-filter_complex_threads','4','-/filter_complex','draft.txt','-map','[out]','-map',n+':a:0','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart','draft.mp4')
}else console.log('node studio.cjs check | gallery | new slug | draft slug | qa slug')

