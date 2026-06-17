import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Calendar as CalendarIcon, Clock, Edit2, Trash2, CheckCircle2, Circle, Check, Ban, CalendarClock } from 'lucide-react';

export default function CompromissoList({ compromissos, onEdit, onDelete, onStatusChange, onReagendar }) {
  if (compromissos.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border border-slate-200 border-dashed">
        <CalendarIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
        <h3 className="text-lg font-medium text-slate-900">Nenhum compromisso</h3>
        <p className="text-slate-500">Você não tem compromissos com estes filtros.</p>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'AGENDADO': return 'bg-blue-100 text-blue-800';
      case 'CONCLUIDO': return 'bg-green-100 text-green-800';
      case 'CANCELADO': return 'bg-red-100 text-red-800';
      case 'REAGENDADO': return 'bg-orange-100 text-orange-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="space-y-4">
      {compromissos.map((comp) => {
        const isTerminado = comp.status === 'CONCLUIDO' || comp.status === 'CANCELADO';
        return (
        <div key={comp.id} className={`bg-white p-5 rounded-xl border transition-all hover:shadow-md flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center ${comp.status === 'CONCLUIDO' ? 'border-green-200 bg-green-50/30' : 'border-slate-200'}`}>
          <div className="flex gap-4 items-start w-full">
            <button 
              onClick={() => onStatusChange(comp.id, comp.status === 'CONCLUIDO' ? 'AGENDADO' : 'CONCLUIDO')}
              className="mt-1 flex-shrink-0"
              title="Marcar/Desmarcar Concluído"
              disabled={comp.status === 'CANCELADO'}
            >
              {comp.status === 'CONCLUIDO' ? (
                <CheckCircle2 className="w-6 h-6 text-green-500 hover:text-green-600 transition-colors" />
              ) : (
                <Circle className={`w-6 h-6 transition-colors ${comp.status === 'CANCELADO' ? 'text-slate-200 cursor-not-allowed' : 'text-slate-300 hover:text-blue-500'}`} />
              )}
            </button>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h3 className={`font-semibold text-lg truncate ${comp.status === 'CONCLUIDO' ? 'line-through text-slate-500' : 'text-slate-800'}`}>
                  {comp.titulo}
                </h3>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(comp.status)}`}>
                  {comp.status}
                </span>
              </div>
              
              {comp.descricao && (
                <p className="text-slate-600 text-sm mb-3 line-clamp-2">{comp.descricao}</p>
              )}

              <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-500">
                <div className="flex items-center gap-1.5">
                  <CalendarIcon className="w-4 h-4 text-slate-400" />
                  {format(new Date(comp.inicio), "dd 'de' MMMM", { locale: ptBR })}
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-400" />
                  {format(new Date(comp.inicio), "HH:mm")} - {format(new Date(comp.fim), "HH:mm")}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 self-end sm:self-auto shrink-0 w-full sm:w-auto justify-end mt-2 sm:mt-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
            {!isTerminado && (
              <>
                <button 
                  onClick={() => onStatusChange(comp.id, 'CONCLUIDO')}
                  className="p-2 text-green-500 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors"
                  title="Concluir compromisso"
                >
                  <Check className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => onStatusChange(comp.id, 'CANCELADO')}
                  className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Cancelar compromisso"
                >
                  <Ban className="w-5 h-5" />
                </button>
              </>
            )}
            {isTerminado && (
              <button 
                onClick={() => onReagendar(comp)}
                className="p-2 text-orange-500 hover:text-orange-700 hover:bg-orange-50 rounded-lg transition-colors"
                title="Reagendar"
              >
                <CalendarClock className="w-5 h-5" />
              </button>
            )}
            <button 
              onClick={() => onEdit(comp)}
              className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Editar"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button 
              onClick={() => onDelete(comp.id)}
              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Excluir"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )})}
    </div>
  );
}
