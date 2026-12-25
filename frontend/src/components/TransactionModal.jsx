import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
const categories = ['Food & Dining','Transport','Shopping','Bills & Utilities','Entertainment','Health','Education','Salary','Freelance','Investment','Other'];
export default function TransactionModal({initial,onClose,onSave}) {
  const [form,setForm]=useState({title:'',amount:'',type:'expense',category:'Food & Dining',date:new Date().toISOString().slice(0,10),note:'',...initial});
  const [error,setError]=useState('');
  const change=e=>setForm({...form,[e.target.name]:e.target.value});
  const submit=async e=>{e.preventDefault();setError('');try{await onSave({...form,amount:Number(form.amount)});}catch(err){setError(err.response?.data?.message||'Could not save transaction');}};
  return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><div className="modal">
    <div className="modal-head"><div><div className="form-kicker">{initial?'UPDATE ENTRY':'NEW ENTRY'}</div><h3>{initial?'Edit transaction':'Add a transaction'}</h3></div><button className="icon-btn" onClick={onClose}><X size={19}/></button></div>
    <form onSubmit={submit}><div className="type-toggle"><button type="button" className={form.type==='expense'?'selected expense':''} onClick={()=>setForm({...form,type:'expense',category:'Food & Dining'})}>Expense</button><button type="button" className={form.type==='income'?'selected income':''} onClick={()=>setForm({...form,type:'income',category:'Salary'})}>Income</button></div>
      <label>Title<input name="title" value={form.title} onChange={change} placeholder="e.g. Grocery shopping" required/></label>
      <div className="form-grid"><label>Amount (₹)<input name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={change} placeholder="0.00" required/></label><label>Date<input name="date" type="date" value={form.date?.slice(0,10)} onChange={change} required/></label></div>
      <label>Category<select name="category" value={form.category} onChange={change}>{categories.filter(c=>form.type==='income'?['Salary','Freelance','Investment','Other'].includes(c):!['Salary','Freelance','Investment'].includes(c)).map(c=><option key={c}>{c}</option>)}</select></label>
      <label>Note <span className="optional">OPTIONAL</span><textarea name="note" value={form.note} onChange={change} placeholder="Add a little detail…" rows="2"/></label>
      {error&&<div className="error-box">{error}</div>}<div className="modal-actions"><button type="button" className="secondary-btn" onClick={onClose}>Cancel</button><button className="primary-btn">{initial?'Save changes':'Add transaction'}</button></div>
    </form></div></div>;
}
