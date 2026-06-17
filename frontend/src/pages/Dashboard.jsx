import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../api';
import { LogOut, Calendar, Plus, X } from 'lucide-react';
import CompromissoForm from '../components/CompromissoForm';
import CompromissoList from '../components/CompromissoList';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [compromissos, setCompromissos] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [statusFilter, setStatusFilter] = useState('');
  const [dataFilter, setDataFilter] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCompromisso, setEditingCompromisso] = useState(null);
  const [reagendandoCompromisso, setReagendandoCompromisso] = useState(null);
  const [reagendarInicio, setReagendarInicio] = useState('');
  const [reagendarFim, setReagendarFim] = useState('');

  const fetchCompromissos = async () => {
    try {
      let url = `/api/compromissos?page=${page}&limit=${limit}`;
      if (statusFilter) url += `&status=${statusFilter}`;
      if (dataFilter) url += `&data=${dataFilter}`;

      const res = await api.get(url);
      setCompromissos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCompromissos();
  }, [page, statusFilter, dataFilter]);

  const handleSave = async (data) => {
    try {
      if (editingCompromisso) {
        await api.put(`/api/compromissos/${editingCompromisso.id}`, data);
      } else {
        await api.post('/api/compromissos', data);
      }
      setIsFormOpen(false);
      setEditingCompromisso(null);
      fetchCompromissos();
    } catch (err) {
      alert('Erro ao salvar compromisso');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.patch(`/api/compromissos/${id}/status`, { status: newStatus });
      fetchCompromissos();
    } catch (err) {
      alert('Erro ao atualizar status');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir?')) {
      try {
        await api.delete(`/api/compromissos/${id}`);
        fetchCompromissos();
      } catch (err) {
        alert('Erro ao deletar compromisso');
      }
    }
  };

  const handleReagendar = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/api/compromissos/${reagendandoCompromisso.id}`, {
        inicio: new Date(reagendarInicio).toISOString(),
        fim: new Date(reagendarFim).toISOString(),
        status: 'REAGENDADO'
      });
      setReagendandoCompromisso(null);
      fetchCompromissos();
    } catch (err) {
      alert(err.response?.data?.erro || 'Erro ao reagendar');
    }
  };

  const openReagendar = (comp) => {
    setReagendandoCompromisso(comp);
    const dateToLocalInput = (dateString) => {
      const d = new Date(dateString);
      d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
      return d.toISOString().slice(0, 16);
    };
    setReagendarInicio(dateToLocalInput(comp.inicio));
    setReagendarFim(dateToLocalInput(comp.fim));
  };

  return (
    <div className="min-h-screen bg-slate-50 relative">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-green-600 font-bold text-xl">
            <Calendar className="w-6 h-6" />
            Agenda
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-600 text-sm hidden sm:inline-block">Olá, {user?.nome}</span>
            <button 
              onClick={logout}
              className="text-slate-500 hover:text-red-500 flex items-center gap-1 text-sm transition-colors"
            >
              <LogOut className="w-4 h-4" /> Sair
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-8">
          <div className="flex gap-2 w-full sm:w-auto flex-wrap">
            <select 
              className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-700 outline-none focus:border-green-500 flex-1 sm:flex-none"
              value={statusFilter}
              onChange={e => { setStatusFilter(e.target.value); setPage(1); }}
            >
              <option value="">Todos os status</option>
              <option value="AGENDADO">Agendado</option>
              <option value="CONCLUIDO">Concluído</option>
              <option value="CANCELADO">Cancelado</option>
              <option value="REAGENDADO">Reagendado</option>
            </select>
            <input 
              type="date"
              className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-700 outline-none focus:border-green-500 flex-1 sm:flex-none"
              value={dataFilter}
              onChange={e => { setDataFilter(e.target.value); setPage(1); }}
            />
          </div>
          <button 
            onClick={() => { setEditingCompromisso(null); setIsFormOpen(true); }}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors w-full sm:w-auto justify-center"
          >
            <Plus className="w-4 h-4" /> Novo Compromisso
          </button>
        </div>

        {isFormOpen && (
          <div className="mb-8">
            <CompromissoForm 
              initialData={editingCompromisso}
              onSave={handleSave}
              onCancel={() => { setIsFormOpen(false); setEditingCompromisso(null); }}
            />
          </div>
        )}

        <CompromissoList 
          compromissos={compromissos} 
          onEdit={(comp) => { setEditingCompromisso(comp); setIsFormOpen(true); window.scrollTo(0, 0); }}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
          onReagendar={openReagendar}
        />

        <div className="mt-8 flex justify-center gap-2">
          <button 
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            className="px-4 py-2 border border-slate-300 rounded-lg text-sm text-slate-600 disabled:opacity-50 hover:bg-slate-50 transition-colors"
          >
            Anterior
          </button>
          <span className="px-4 py-2 text-sm text-slate-600 flex items-center">Página {page}</span>
          <button 
            disabled={compromissos.length < limit}
            onClick={() => setPage(p => p + 1)}
            className="px-4 py-2 border border-slate-300 rounded-lg text-sm text-slate-600 disabled:opacity-50 hover:bg-slate-50 transition-colors"
          >
            Próxima
          </button>
        </div>
      </main>

      {reagendandoCompromisso && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-slate-800">Reagendar Compromisso</h2>
              <button onClick={() => setReagendandoCompromisso(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-slate-600 mb-4 truncate">{reagendandoCompromisso.titulo}</p>
            <form onSubmit={handleReagendar} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Novo Início</label>
                <input 
                  type="datetime-local" 
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                  value={reagendarInicio}
                  onChange={e => setReagendarInicio(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Novo Fim</label>
                <input 
                  type="datetime-local" 
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                  value={reagendarFim}
                  onChange={e => setReagendarFim(e.target.value)}
                />
              </div>
              <div className="flex gap-2 justify-end mt-6">
                <button 
                  type="button" 
                  onClick={() => setReagendandoCompromisso(null)}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                >
                  Confirmar Reagendamento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
