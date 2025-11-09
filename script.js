/* police_v4.2_final script */
let leaders = [], officers = [], managers = [], ncos = [], units = [];
let startTime = '', endTime = '';

/* Toast */
function showToast(msg, type='info', duration=2500){
  const wrap = document.getElementById('toastWrap');
  const el = document.createElement('div'); el.className = 'toast ' + type; el.innerText = msg;
  wrap.appendChild(el); requestAnimationFrame(()=> el.classList.add('show'));
  setTimeout(()=> { el.classList.remove('show'); setTimeout(()=> el.remove(), 200); }, duration);
}

/* Init */
document.addEventListener('DOMContentLoaded', ()=>{
  setTimeout(()=>{ document.getElementById('intro').style.display='none'; document.getElementById('app').style.display='block'; }, 3000);

  // handlers for lists
  document.getElementById('addLeaderBtn').addEventListener('click', ()=>{ const v = document.getElementById('leaderInput').value.trim(); if(!v) return; leaders.push(v); document.getElementById('leaderInput').value=''; renderAll(); showToast('أضيفت قيادة','success'); });
  document.getElementById('addOfficerBtn').addEventListener('click', ()=>{ const v = document.getElementById('officerInput').value.trim(); if(!v) return; officers.push(v); document.getElementById('officerInput').value=''; renderAll(); showToast('أضيف ضابط','success'); });
  document.getElementById('addManagerBtn').addEventListener('click', ()=>{ const name = document.getElementById('managerName').value.trim(); const code = document.getElementById('managerCode').value.trim(); if(!name && !code) return; managers.push({name,code}); document.getElementById('managerName').value=''; document.getElementById('managerCode').value=''; renderAll(); showToast('أضيف مسؤول الفترة','success'); });
  document.getElementById('addNcoBtn').addEventListener('click', ()=>{ const name = document.getElementById('ncoName').value.trim(); const code = document.getElementById('ncoCode').value.trim(); if(!name && !code) return; ncos.push({name,code}); document.getElementById('ncoName').value=''; document.getElementById('ncoCode').value=''; renderAll(); showToast('أضيف ضابط صف','success'); });

  document.getElementById('addUnitRow').addEventListener('click', () => addUnitRow());
  document.getElementById('setStartBtn').addEventListener('click', setStartTime);
  document.getElementById('setEndBtn').addEventListener('click', setEndTime);
  document.getElementById('copyBtn').addEventListener('click', ()=>{ copyResult(); showToast('تم النسخ','success'); });

  // OCR
  document.getElementById('uploadBtn').addEventListener('click', ()=> document.getElementById('fileInput').click());
  document.getElementById('uploadBox').addEventListener('paste', handlePasteInBox);
  document.getElementById('uploadBox').addEventListener('click', ()=> document.getElementById('fileInput').click());
  document.getElementById('fileInput').addEventListener('change', e=> { if(e.target.files and e.target.files[0]) handleFile(e.target.files[0]); e.target.value=''; });

  document.getElementById('pasteToResult').addEventListener('click', ()=> { const t = document.getElementById('extractedText').value.trim(); if(t){ appendToResult(t); showToast('تم النقل','success'); updateResult(); } });
  document.getElementById('clearExtracted').addEventListener('click', ()=> { document.getElementById('extractedText').value=''; });

  document.getElementById('modalCancel').addEventListener('click', closeModal);
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalSave').addEventListener('click', saveModal);
  document.getElementById('addModalPartner').addEventListener('click', addModalPartner);

  ['opsName','opsCode','opsDeputy','opsDeputyCode'].forEach(id=> { const el=document.getElementById(id); if(el) el.addEventListener('input', updateResult); });

  addUnitRow(); renderAll();
});

/* render list pills */
defn_error = True
