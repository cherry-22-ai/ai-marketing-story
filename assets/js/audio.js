
'use strict';
// Use one native streaming media element. Never wait for whole-score decoding on a phone.
window.createFilmAudioController=({getTime,isRunning,isCase,onState,slowMs=8000})=>{
 const audio=document.createElement('audio');audio.preload='none';audio.hidden=true;audio.setAttribute('playsinline','');audio.setAttribute('data-story-audio','');audio.volume=1;document.body.append(audio);
 let enabled=false,phase='off',attached=false,pending=false,token=0,timer=null,lastMessage='';
 function emit(next,message=''){if(phase===next&&message===lastMessage)return;phase=next;lastMessage=message;onState({enabled,phase,message});}
 function clearTimer(){clearTimeout(timer);timer=null;}
 function attach(){if(attached)return;audio.src=window.FILM_MUSIC_STREAM||'assets/story-score.mp3';attached=true;}
 function align(){if(audio.readyState>=1&&!audio.seeking){const duration=Number.isFinite(audio.duration)?audio.duration:Infinity,target=Math.max(0,Math.min(getTime(),duration-.05));if(Math.abs(audio.currentTime-target)>.65)try{audio.currentTime=target}catch{}}}
 function watch(){clearTimer();timer=setTimeout(()=>{if(enabled&&isRunning()&&!isCase()&&(pending||audio.readyState<3))emit('slow','配乐加载较慢，可点“重试声音”；故事会继续播放。');},slowMs);}
 function pause(){++token;pending=false;clearTimer();audio.pause();if(!enabled)emit('off','声音已关闭');else if(!['error','blocked'].includes(phase))emit('paused','声音已开启，继续故事时播放');}
 function fail(error){clearTimer();if(!enabled)return;if(error?.name==='AbortError')return;emit(error?.name==='NotAllowedError'?'blocked':'error',error?.name==='NotAllowedError'?'浏览器需要你点一下，才能播放声音。':'配乐暂未加载成功。请检查网络后重试，故事可继续观看。');}
 function sync(){
  if(!enabled||!isRunning()||isCase()||document.hidden){if(pending||!audio.paused)pause();return;}
  if(['blocked','error'].includes(phase))return;
  attach();align();if(pending||!audio.paused)return;
  const attempt=++token;pending=true;emit('loading','正在准备配乐；故事可继续观看。');watch();
  // Must happen synchronously when sync is reached from a tap handler.
  try{Promise.resolve(audio.play()).then(()=>{if(attempt!==token)return;pending=false;clearTimer();if(!enabled||!isRunning()||isCase()){audio.pause();return;}align();emit('playing','配乐已开启');}).catch(e=>{if(attempt!==token)return;pending=false;fail(e)});}catch(e){pending=false;fail(e);}
 }
 function retry(){pause();audio.removeAttribute('src');audio.load();attached=false;emit('paused','正在重新连接配乐…');sync();}
 function setEnabled(value,reload=false){enabled=!!value;if(!enabled){pause();return;}if(reload||phase==='error'||phase==='slow')retry();else{if(phase==='blocked'||phase==='off')emit('paused','声音已开启');sync();}}
 audio.addEventListener('loadedmetadata',align);audio.addEventListener('canplay',()=>{if(enabled&&!isCase()&&isRunning()&&!pending)sync()});
 audio.addEventListener('playing',()=>{if(enabled&&isRunning()&&!isCase()){clearTimer();align();emit('playing','配乐已开启')}else audio.pause()});
 audio.addEventListener('waiting',()=>{if(enabled&&isRunning()&&!isCase()){emit('loading','配乐正在缓冲，恢复后会接着播放。');watch()}});
 audio.addEventListener('stalled',()=>{if(enabled&&isRunning()&&!isCase())watch()});
 audio.addEventListener('error',()=>{if(!attached)return;++token;pending=false;fail(audio.error)});
 const online=()=>{if(enabled&&['error','slow'].includes(phase))retry();};
 const visibility=()=>{if(document.hidden)pause();else sync();};window.addEventListener('online',online);document.addEventListener('visibilitychange',visibility);
 return {setEnabled,sync,pause,retry,get phase(){return phase},get enabled(){return enabled},get media(){return audio},destroy(){enabled=false;pause();window.removeEventListener('online',online);document.removeEventListener('visibilitychange',visibility);audio.removeAttribute('src');audio.load();audio.remove()}};
};

