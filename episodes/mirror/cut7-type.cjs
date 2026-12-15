const fs=require('fs')
let ass=fs.readFileSync('../../assets/brand/title.ass','utf8').split('Dialogue:')[0]
const time=seconds=>'0:00:'+seconds.toFixed(2).padStart(5,'0')
const green='96FF7C',red='465AFF',white='FFFFFF',gold='5ADFFF'
function event(start,end,layer,body){ass+='Dialogue: '+layer+','+time(start)+','+time(end)+',Title,,0,0,0,,'+body+'\n'}
function label(start,end,words,height,size,color=white,angle=0,center=354,pop=true){
 const effect=pop?'\\fscx78\\fscy78\\t(0,75,\\fscx107\\fscy107)\\t(75,145,\\fscx100\\fscy100)':''
 event(start,end,4,'{\\an5\\pos('+center+','+height+')\\frz'+angle+'\\fs'+size+'\\bord4\\shad4\\3c&H100E12&\\3a&H12&\\1c&H'+color+'&'+effect+'}'+words)
}
function rect(start,end,left,top,width,height,color,alpha='00',layer=1){
 event(start,end,layer,'{\\an7\\pos('+left+','+top+')\\bord0\\shad0\\1a&H'+alpha+'&\\1c&H'+color+'&\\p1}m 0 0 l '+width+' 0 '+width+' '+height+' 0 '+height+'{\\p0}')
}
const rate=44100
const fx=new Float32Array(rate*52)
function tone(start,hz,length,gain,endhz=hz,noise=0){
 let phase=0
 for(let sample=0;sample<length*rate;sample++){
  const frac=sample/length/rate
  phase+=2*Math.PI*(hz+(endhz-hz)*frac)/rate
  fx[Math.round(start*rate)+sample]+=Math.min(sample/80,1)*Math.pow(1-frac,2)*gain*(Math.sin(phase)*(1-noise)+noise*(Math.random()*2-1))
 }
}

module.exports={label,rect,event,tone,green,gold,white,red,fx,save:()=>fs.writeFileSync("cut7.ass",ass)}