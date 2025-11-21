// import { useEffect, useState } from 'react';
// import API from '../services/api';
// import { connectSocket } from '../sockets/socket';
// export default function Leads(){
//   const [leads, setLeads] = useState([]);
//   useEffect(()=>{
//     const socket = window.__socket || connectSocket();
//     window.__socket = socket;
//     const fetchLeads = async ()=>{
//       try{
//         const res = await API.get('/leads?sellerId=' + (localStorage.getItem('sellerId') || ''));
//         setLeads(res.data);
//       } catch(err){ console.error(err) }
//     }
//     fetchLeads();
//     socket.on('newLead', (payload)=>{
//       API.get(`/leads/${payload.leadId}`).then(r=> setLeads(prev=>[r.data,...prev])).catch(console.error);
//     });
//     return ()=>{ socket.off('newLead'); }
//   },[]);
//   return (
//     <div style={{padding:20}}>
//       <h2>Leads</h2>
//       {leads.map(l=>(
//         <div key={l._id} style={{border:'1px solid #ddd',padding:10,margin:10}}>
//           <div><strong>{l.clientName}</strong> — {l.budget}</div>
//           <div>{l.location} • {l.category}</div>
//         </div>
//       ))}
//     </div>
//   )
// }





import { useEffect, useState } from "react";

export default function Leads() {
  const [leads, setLeads] = useState([]);

  // Fake API seed 20 leads
  const initialLeads = [...Array(20).keys()].map((i) => ({
    id: `lead_${i + 1}`,
    clientName: `Client ${i + 1}`,
    budget: Math.floor(Math.random() * 90000) + 10000,
    location: ["Mumbai", "Delhi", "Pune", "Hyderabad"][i % 4],
    category: ["Construction", "Plumbing", "Electrical", "IT"][i % 4],
  }));

  // Generates 1 new fake lead
  const generateFakeLead = () => ({
    id: "lead_" + Math.random().toString(36).substring(2, 9),
    clientName: "Client " + Math.floor(Math.random() * 999),
    budget: Math.floor(Math.random() * 90000) + 10000,
    location: ["Mumbai", "Delhi", "Pune", "Hyderabad"][
      Math.floor(Math.random() * 4)
    ],
    category: ["Construction", "Plumbing", "Electrical", "IT"][
      Math.floor(Math.random() * 4)
    ],
  });

  useEffect(() => {
    // load fake leads
    setLeads(initialLeads);

    // every 7 seconds, add a new fake lead
    const interval = setInterval(() => {
      const newLead = generateFakeLead();
      setLeads((prev) => [newLead, ...prev]);
      console.log("New Lead Arrived:", newLead);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>{/* Real-time Fake */} Leads</h2> 

      {leads.map((l) => (
        <div
          key={l.id}
          style={{
            border: "1px solid #ddd",
            padding: 10,
            margin: 10,
            borderRadius: 8,
          }}
        >
          <div>
            <strong>{l.clientName}</strong> — ₹{l.budget}
          </div>
          <div>
            {l.location} • {l.category}
          </div>
        </div>
      ))}
    </div>
  );
}