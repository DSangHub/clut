const TYPES = {'audio/webm':'webm','audio/mp4':'mp4','audio/ogg':'ogg','audio/wav':'wav','audio/mpeg':'mp3'};
module.exports = async function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST') {res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed'});}
  const {audio,mimeType}=req.body||{};
  const type=typeof mimeType==='string'?mimeType.split(';')[0].toLowerCase():'';
  if(!Object.hasOwn(TYPES,type)||typeof audio!=='string'||!audio.length||audio.length>2400000||!/^[A-Za-z0-9+/]+={0,2}$/.test(audio)) return res.status(400).json({error:'Record a short supported audio clip.'});
  const key=process.env.OPENAI_API_KEY;
  if(!key) return res.status(503).json({error:'Voice service not configured.'});
  try {
    const form=new FormData();
    form.append('file',new Blob([Buffer.from(audio,'base64')],{type}),'voice.'+TYPES[type]);
    form.append('model','gpt-transcribe');
    const response=await fetch('https://api.openai.com/v1/audio/transcriptions',{method:'POST',headers:{Authorization:'Bearer '+key},body:form,signal:AbortSignal.timeout(25000)});
    if(!response.ok){console.error('Transcription failed:',response.status);return res.status(response.status===429?429:502).json({error:'Voice transcription temporarily unavailable.'});}
    const data=await response.json();
    if(typeof data.text!=='string'||!data.text.trim())return res.status(422).json({error:'No speech detected. Try again.'});
    return res.status(200).json({text:data.text});
  }catch(e){console.error('Transcription failed:',e.name);return res.status(502).json({error:'Voice transcription temporarily unavailable.'});}
};
