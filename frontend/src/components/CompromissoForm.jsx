import { useState, useEffect } from 'react';
import { format } from 'date-fns';

export default function CompromissoForm({ initialData, onSave, onCancel }) {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [inicio, setInicio] = useState('');
  const [fim, setFim] = useState('');

  useEffect(() => {
    if (initialData) {
      setTitulo(initialData.titulo);
      setDescricao(initialData.descricao || '');
      setInicio(format(new Date(initialData.inicio), "yyyy-MM-dd'T'HH:mm"));
      setFim(format(new Date(initialData.fim), "yyyy-MM-dd'T'HH:mm"));
    } else {
      setTitulo('');
      setDescricao('');
      setInicio('');
      setFim('');
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ titulo, descricao, inicio: new Date(inicio).toISOString(), fim: new Date(fim).toISOString() });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-lg font-bold text-slate-800 mb-4">{initialData ? 'Editar Compromisso' : 'Novo Compromisso'}</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Título</label>
          <input 
            type="text" 
            required
            className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            value={titulo}
            onChange={e => setTitulo(e.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Descrição</label>
          <textarea 
            className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            value={descricao}
            onChange={e => setDescricao(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Início</label>
          <input 
            type="datetime-local" 
            required
            className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            value={inicio}
            onChange={e => setInicio(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Fim</label>
          <input 
            type="datetime-local" 
            required
            className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            value={fim}
            onChange={e => setFim(e.target.value)}
          />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <button 
          type="button" 
          onClick={onCancel}
          className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
        >
          Cancelar
        </button>
        <button 
          type="submit" 
          className="px-4 py-2 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
        >
          Salvar
        </button>
      </div>
    </form>
  );
}
