const $=id=>document.getElementById(id);
const ids=['bookingDate','clientName','clientPhone','clientAddress','eventDate','eventType','pax','bookingType','banquetCharges','estimate','bookingAmount','paymentMode','notes'];
let bookings=JSON.parse(localStorage.getItem('mb_bookings')||'[]');
let firm=JSON.parse(localStorage.getItem('mb_firm')||'{}');
let currentId=null;
function today(){return new Date().toISOString().slice(0,10)}
function loadFirm(){
 $('firmName').value=firm.name||'Mahinder Banquet';$('firmAddress').value=firm.address||'';$('firmPhone').value=firm.phone||'';
 $('firmTitle').textContent=firm.name||'MAHINDER BANQUET';$('firmAddressView').textContent=firm.address||'';
 $('firmPhoneView').textContent=firm.phone?'Phone: '+firm.phone:'';
}
function saveFirm(){firm={name:$('firmName').value.trim()||'Mahinder Banquet',address:$('firmAddress').value.trim(),phone:$('firmPhone').value.trim()};localStorage.setItem('mb_firm',JSON.stringify(firm));loadFirm();$('firmEditor').hidden=true}
function values(){return Object.fromEntries(ids.map(id=>[id,$(id).value]))}
function fill(data){ids.forEach(id=>$(id).value=data[id]||'');currentId=data.id||null}
function clear(){ $('bookingForm').reset();$('bookingDate').value=today();currentId=null}
function save(){
 const data=values();if(!data.clientName.trim()){alert('Please enter the client name.');return}
 data.id=currentId||String(Date.now());data.updatedAt=new Date().toISOString();
 const index=bookings.findIndex(b=>b.id===data.id);if(index>=0)bookings[index]=data;else bookings.unshift(data);
 localStorage.setItem('mb_bookings',JSON.stringify(bookings));render();currentId=data.id;alert('Booking saved on this device.');
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function money(v){return v?Number(v).toLocaleString('en-IN',{maximumFractionDigits:2}):'—'}
function render(){
 $('savedList').innerHTML=bookings.length?bookings.map(b=>`<div class="saved-item"><div><strong>${esc(b.clientName)}</strong><small>${esc(b.eventType||'Event not specified')} · ${esc(b.eventDate||'Date not set')} · Advance ₹${money(b.bookingAmount)}</small></div><div class="actions"><button class="secondary" data-load="${esc(b.id)}">Open</button><button class="danger" data-delete="${esc(b.id)}">Delete</button></div></div>`).join(''):'<p class="note">No bookings saved yet.</p>';
}
function printCopy(type){
 $('printBookingDate').textContent='Booking Date: '+($('bookingDate').value||'—');
 document.body.classList.remove('print-customer','print-banquet');document.body.classList.add(type==='customer'?'print-customer':'print-banquet');
 window.print();
}
$('bookingForm').addEventListener('submit',e=>{e.preventDefault();save()});
$('editFirmBtn').onclick=()=>$('firmEditor').hidden=!$('firmEditor').hidden;
$('saveFirmBtn').onclick=saveFirm;
$('newBtn').onclick=clear;$('clearBtn').onclick=clear;
$('customerPrint').onclick=()=>printCopy('customer');$('banquetPrint').onclick=()=>printCopy('banquet');
$('savedList').addEventListener('click',e=>{
 const load=e.target.dataset.load,del=e.target.dataset.delete;
 if(load){const b=bookings.find(x=>x.id===load);if(b)fill(b)}
 if(del&&confirm('Delete this saved booking?')){bookings=bookings.filter(x=>x.id!==del);localStorage.setItem('mb_bookings',JSON.stringify(bookings));render()}
});
$('exportBtn').onclick=()=>{const blob=new Blob([JSON.stringify({firm,bookings},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='mahinder-banquet-backup.json';a.click();URL.revokeObjectURL(a.href)};
$('importFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(!Array.isArray(d.bookings))throw Error();bookings=d.bookings;firm=d.firm||firm;localStorage.setItem('mb_bookings',JSON.stringify(bookings));localStorage.setItem('mb_firm',JSON.stringify(firm));loadFirm();render();alert('Backup imported.')}catch{alert('This backup file is not valid.')}e.target.value=''};
window.addEventListener('afterprint',()=>document.body.classList.remove('print-customer','print-banquet'));
$('bookingDate').value=today();loadFirm();render();
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
