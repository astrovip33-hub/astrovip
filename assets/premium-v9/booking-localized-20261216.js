import {k as takenSlots,l as createBooking} from './chunks/chunk-L7OBLPYA.js';
const translations={
  "en": {
    "loading": "Checking availability…",
    "available": "Availability is up to date.",
    "availError": "Could not check availability. Please try again before booking.",
    "choose": "Choose an available time.",
    "busy": "unavailable",
    "taken": "That time is no longer available. Choose another time.",
    "sending": "Recording your appointment…",
    "failure": "The appointment could not be recorded. Check your details and try again.",
    "result": "Appointment recorded:"
  },
  "it": {
    "loading": "Verifica della disponibilità…",
    "available": "Disponibilità aggiornata.",
    "availError": "Impossibile verificare la disponibilità. Riprova prima di prenotare.",
    "choose": "Scegli un orario disponibile.",
    "busy": "non disponibile",
    "taken": "L’orario non è più disponibile. Scegline un altro.",
    "sending": "Registrazione dell’appuntamento…",
    "failure": "Non è stato possibile registrare l’appuntamento. Controlla i dati e riprova.",
    "result": "Appuntamento registrato:"
  }
};
const lang=document.documentElement.lang;
const msg=translations[lang];
const allowedHost=location.protocol==='https:' && ['astrovip.ro','www.astrovip.ro'].includes(location.hostname);
const f=document.querySelector('#booking-form'), date=document.querySelector('#booking-date');
const times=document.querySelector('#booking-times'), status=document.querySelector('#booking-status');
const send=f?.querySelector('button[type=submit]'), retry=document.querySelector('#booking-retry');
const booked=new Set(), schedule=['10:00','12:00','14:00','16:00','18:00'];
const bucharestDate=()=>{const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Bucharest',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return [parts.year,parts.month,parts.day].join('-');};
const key=(d,t)=>d+'|'+t.slice(0,5);
const tone=(message,type='ok')=>{status.textContent=message; status.dataset.tone=type;};
let ready=false, pending=false;
function render() {
  const prior=f.querySelector('input[name=booking_time]:checked')?.value;
  times.replaceChildren();
  for(const time of schedule) {
    const busy=booked.has(key(date.value,time));
    const label=document.createElement('label');
    label.className='slot'+(busy?' busy':'');
    const radio=document.createElement('input');radio.type='radio';radio.name='booking_time';radio.value=time;radio.required=true;radio.disabled=busy||!date.value||(!ready&&allowedHost);radio.checked=!radio.disabled&&prior===time;
    const caption=document.createElement('span');caption.textContent=time+(busy?' · '+msg.busy:'');
    label.append(radio,caption);times.append(label);
  }
  send.disabled=!allowedHost||!ready||pending;
}
async function refresh(report=true) {
  ready=false;retry.hidden=true;render();if(report)tone(msg.loading,'warn');
  try {
    const rows=await takenSlots(bucharestDate(),60);booked.clear();
    rows.forEach(row=>booked.add(key(String(row.booking_date),String(row.booking_time))));
    ready=true;if(report)tone(msg.available);
  } catch {tone(msg.availError,'error');retry.hidden=false;}
  finally {render();}
}
if(f&&date&&times&&status&&send&&retry&&msg){
  const today=bucharestDate(),max=new Date(today+'T12:00:00Z');max.setUTCDate(max.getUTCDate()+60);
  date.min=today;date.max=max.toISOString().slice(0,10);date.value=today;
  date.addEventListener('change',()=>{f.querySelectorAll('input[name=booking_time]').forEach(x=>x.checked=false);render();});
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    if(!allowedHost||!ready||pending||!f.reportValidity())return;
    const data=new FormData(f), d=date.value, time=data.get('booking_time');
    if(typeof time!=='string'||!schedule.includes(time)){tone(msg.choose,'error');return;}
    if(booked.has(key(d,time))){tone(msg.taken,'error');await refresh(false);return;}
    const field=k=>String(data.get(k)||'').trim();
    document.querySelector('#booking-success').hidden=true;
    pending=true;render();tone(msg.sending,'warn');
    try{
      await createBooking({bookingDate:d,bookingTime:time,name:field('name'),phone:field('phone'),service:field('service'),mode:field('mode'),note:field('note')});
      booked.add(key(d,time));f.reset();date.value=d;
      const formatted=new Intl.DateTimeFormat(lang,{dateStyle:'long',timeZone:'UTC'}).format(new Date(d+'T12:00:00Z'));
      tone(msg.result+' '+formatted+' · '+time);document.querySelector('#booking-success').hidden=false;
    }catch(error){
      if(/slot_already_booked|duplicate|23505/i.test(String(error?.message||error))){tone(msg.taken,'error');await refresh(false);}
      else tone(msg.failure,'error');
    }finally{pending=false;render();}
  });
  retry.addEventListener('click',()=>{if(allowedHost)refresh();});
  if(allowedHost)refresh();
  else{
    document.querySelector('#booking-preview').hidden=false;
    booked.add(key(today,'12:00'));
    render();
  }
}
