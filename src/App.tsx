import { useState } from 'react';

interface Cita {
  id: number;
  cliente: string;
  servicio: string;
  fecha: string;
  estado: 'Pendiente' | 'Confirmado';
}

export default function App() {
  const [citas, setCitas] = useState<Cita[]>([
    { id: 1, cliente: 'Carlos Mendoza', servicio: 'Consultoría Comercial', fecha: '2026-08-01', estado: 'Confirmado' },
    { id: 2, cliente: 'Ana Patria', servicio: 'Despacho de Mercancía', fecha: '2026-08-03', estado: 'Pendiente' },
  ]);

  const [nombre, setNombre] = useState('');
  const [servicio, setServicio] = useState('Consultoría Comercial');
  const [fecha, setFecha] = useState('');

  const agendarCita = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre || !fecha) return alert('Por favor, completa todos los campos.');

    const nuevaCita: Cita = {
      id: Date.now(),
      cliente: nombre,
      servicio: servicio,
      fecha: fecha,
      estado: 'Pendiente'
    };

    setCitas([...citas, nuevaCita]);
    setNombre('');
    setFecha('');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#090d16', color: '#f1f5f9', fontFamily: 'system-ui, sans-serif', padding: '30px 15px' }}>
      
      <header style={{ textAlign: 'center', marginBottom: '35px' }}>
        <h1 style={{ margin: '0', fontSize: '36px', fontWeight: '800', background: 'linear-gradient(to right, #fbbf24, #d97706)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textShadow: '0 0 25px rgba(251, 191, 36, 0.2)' }}>
          Ámbar Comercial Gestión de Citas
        </h1>
        <p style={{ color: '#64748b', margin: '5px 0 0' }}>Planificación inteligente y control de pedidos en tiempo real</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '15px', maxWidth: '900px', margin: '0 auto 35px' }}>
        <div style={{ background: '#111827', padding: '15px', borderRadius: '12px', border: '1px solid #1e293b', textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#94a3b8', textTransform: 'uppercase' }}>Total Pedidos</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#fff', marginTop: '5px' }}>{citas.length}</div>
        </div>
        <div style={{ background: '#111827', padding: '15px', borderRadius: '12px', border: '1px solid #1e293b', textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#94a3b8', textTransform: 'uppercase' }}>Confirmados</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#10b981', marginTop: '5px' }}>{citas.filter(c => c.estado === 'Confirmado').length}</div>
        </div>
        <div style={{ background: '#111827', padding: '15px', borderRadius: '12px', border: '1px solid #1e293b', textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#94a3b8', textTransform: 'uppercase' }}>Pendientes</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#f59e0b', marginTop: '5px' }}>{citas.filter(c => c.estado === 'Pendiente').length}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px', maxWidth: '900px', margin: '0 auto', alignItems: 'start' }}>
        
        <section style={{ background: '#111827', padding: '25px', borderRadius: '16px', border: '1px solid #1e293b', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
          <h2 style={{ fontSize: '18px', margin: '0 0 15px 0', color: '#fbbf24' }}>Agendar Nuevo Pedido o Cita</h2>
          <form onSubmit={agendarCita} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: '#94a3b8', marginBottom: '5px' }}>Nombre del Cliente</label>
              <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej. Juan Pérez" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#1f2937', color: '#fff', outline: 'none' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: '#94a3b8', marginBottom: '5px' }}>Tipo de Servicio o Pedido</label>
              <select value={servicio} onChange={(e) => setServicio(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#1f2937', color: '#fff', outline: 'none' }}>
                <option value="Consultoría Comercial">Consultoría Comercial</option>
                <option value="Despacho de Mercancía">Despacho de Mercancía</option>
                <option value="Soporte Técnico Ámbar">Soporte Técnico Ámbar</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: '#94a3b8', marginBottom: '5px' }}>Fecha de la Cita</label>
              <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#1f2937', color: '#fff', outline: 'none' }} />
            </div>
            <button type="submit" style={{ padding: '12px', backgroundColor: '#fbbf24', color: '#090d16', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '5px', boxShadow: '0 4px 12px rgba(251, 191, 36, 0.2)' }}>
              Registrar en Agenda
            </button>
          </form>
        </section>

        <section style={{ background: '#111827', padding: '25px', borderRadius: '16px', border: '1px solid #1e293b' }}>
          <h2 style={{ fontSize: '18px', margin: '0 0 15px 0', color: '#e2e8f0' }}>Control de Agenda Activa</h2>
          {citas.length === 0 ? (
            <p style={{ color: '#64748b', textAlign: 'center' }}>No hay citas agendadas.</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #334155', color: '#94a3b8' }}>
                    <th style={{ padding: '10px 5px' }}>Cliente</th>
                    <th style={{ padding: '10px 5px' }}>Servicio</th>
                    <th style={{ padding: '10px 5px' }}>Fecha</th>
                    <th style={{ padding: '10px 5px' }}>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {citas.map((cita) => (
                    <tr key={cita.id} style={{ borderBottom: '1px solid #1e293b' }}>
                      <td style={{ padding: '12px 5px', fontWeight: '500' }}>{cita.cliente}</td>
                      <td style={{ padding: '12px 5px', color: '#cbd5e1' }}>{cita.servicio}</td>
                      <td style={{ padding: '12px 5px', color: '#94a3b8' }}>{cita.fecha}</td>
                      <td style={{ padding: '12px 5px' }}>
                        <span style={{ padding: '3px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: 'bold', backgroundColor: cita.estado === 'Confirmado' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)', color: cita.estado === 'Confirmado' ? '#10b981' : '#f59e0b' }}>
                          {cita.estado}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

      </div>
    </div>
  );
}