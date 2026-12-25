import { LayoutDashboard, ArrowLeftRight, ChartNoAxesCombined, Settings, LogOut, Wallet } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export default function Sidebar({active,setActive}) {
  const {user,logout}=useAuth();
  const items=[['Overview',LayoutDashboard],['Transactions',ArrowLeftRight],['Insights',ChartNoAxesCombined]];
  return <aside className="sidebar"><div className="brand"><span className="brand-icon"><Wallet size={20}/></span> spendwise</div>
    <div className="nav-caption">WORKSPACE</div><nav>{items.map(([name,Icon])=><button key={name} className={`nav-item ${active===name?'active':''}`} onClick={()=>setActive(name)}><Icon size={18}/>{name}{name==='Transactions'&&<span className="nav-dot"/>}</button>)}</nav>
    <div className="sidebar-bottom"><div className="nav-caption">ACCOUNT</div><div className="profile-row"><div className="avatar">{user?.name?.[0]?.toUpperCase()||'U'}</div><div className="profile-info"><strong>{user?.name}</strong><small>{user?.email}</small></div></div><button className="nav-item logout" onClick={logout}><LogOut size={17}/> Sign out</button><div className="sidebar-footer">SpendWise <span>v1.0.0</span></div></div>
  </aside>;
}
