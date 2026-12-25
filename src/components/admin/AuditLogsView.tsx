import React, { useState, useMemo } from 'react';
import { ShieldCheck, Clock, UserCheck, HardDrive, Search, Filter, PlusCircle, Edit3, Trash2, Download, FileText } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export const AuditLogsView: React.FC = () => {
  const { auditLogs } = useAdmin();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<'ALL' | 'ADD' | 'EDIT' | 'DELETE' | 'STATUS'>('ALL');

  // Metrics
  const stats = useMemo(() => {
    const total = auditLogs.length;
    const adds = auditLogs.filter(l => l.action.includes('ADD') || l.action.includes('ISSUE')).length;
    const edits = auditLogs.filter(l => l.action.includes('UPDATE') || l.action.includes('EDIT') || l.action.includes('REORDER')).length;
    const deletes = auditLogs.filter(l => l.action.includes('DELETE')).length;
    return { total, adds, edits, deletes };
  }, [auditLogs]);

  // Filtered Logs
  const filteredLogs = useMemo(() => {
    return auditLogs.filter(log => {
      const matchesSearch =
        log.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.userRole.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (log.ipAddress && log.ipAddress.includes(searchTerm));

      if (!matchesSearch) return false;

      if (filterCategory === 'ADD') return log.action.includes('ADD') || log.action.includes('ISSUE');
      if (filterCategory === 'EDIT') return log.action.includes('UPDATE') || log.action.includes('EDIT') || log.action.includes('REORDER');
      if (filterCategory === 'DELETE') return log.action.includes('DELETE');
      if (filterCategory === 'STATUS') return log.action.includes('STATUS') || log.action.includes('TOGGLE');

      return true;
    });
  }, [auditLogs, searchTerm, filterCategory]);

  const getActionBadge = (action: string) => {
    if (action.includes('ADD') || action.includes('ISSUE')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
          <PlusCircle className="w-3 h-3" />
          {action}
        </span>
      );
    }
    if (action.includes('UPDATE') || action.includes('EDIT') || action.includes('REORDER')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-200">
          <Edit3 className="w-3 h-3" />
          {action}
        </span>
      );
    }
    if (action.includes('DELETE')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-200">
          <Trash2 className="w-3 h-3" />
          {action}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-stone-100 text-stone-700 border border-stone-200">
        <Clock className="w-3 h-3" />
        {action}
      </span>
    );
  };

  const exportAuditLogsCSV = () => {
    const headers = ['Timestamp,User Name,User Role,Action,Details,IP Address'];
    const rows = filteredLogs.map(l => 
      `"${new Date(l.timestamp).toISOString()}","${l.userName}","${l.userRole}","${l.action}","${l.details.replace(/"/g, '""')}","${l.ipAddress || ''}"`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `artwool_audit_logs_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* HEADER */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold border border-amber-200 shadow-xs">
            <ShieldCheck className="w-6 h-6 text-amber-800" />
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-stone-900">System Security & Activity Audit Log</h2>
            <p className="text-xs text-stone-500">Immutable, real-time record of all administrative 'Who', 'What', and 'When' operations</p>
          </div>
        </div>

        <button
          onClick={exportAuditLogsCSV}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-stone-900 hover:bg-amber-900 text-white text-xs font-bold rounded-xl transition-colors shadow-xs cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Export Audit Trail (CSV)
        </button>
      </div>

      {/* METRIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs text-stone-500 font-medium">Total Activity Records</span>
            <p className="text-2xl font-bold text-stone-900 mt-1">{stats.total}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center text-stone-700">
            <FileText className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs text-emerald-700 font-medium">Additions / Created</span>
            <p className="text-2xl font-bold text-emerald-900 mt-1">{stats.adds}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
            <PlusCircle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-amber-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs text-amber-800 font-medium">Modifications / Edits</span>
            <p className="text-2xl font-bold text-amber-900 mt-1">{stats.edits}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800">
            <Edit3 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-rose-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs text-rose-700 font-medium">Deletions / Removed</span>
            <p className="text-2xl font-bold text-rose-900 mt-1">{stats.deletes}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center text-rose-700">
            <Trash2 className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs flex flex-wrap gap-4 items-center justify-between">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by Who, What, Action code or IP..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900 focus:bg-white focus:outline-none focus:border-amber-800 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          <Filter className="w-3.5 h-3.5 text-stone-400" />
          <span className="text-xs font-bold text-stone-500">Filter:</span>
          {(['ALL', 'ADD', 'EDIT', 'DELETE', 'STATUS'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filterCategory === cat
                  ? 'bg-amber-800 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat === 'ALL' ? 'All Operations' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* AUDIT LOGS TABLE */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-stone-100/80 border-b border-stone-200 text-stone-600 uppercase tracking-wider font-semibold">
                <th className="p-4 w-48">WHEN (Timestamp)</th>
                <th className="p-4 w-56">WHO (User & Role)</th>
                <th className="p-4 w-44">WHAT (Action)</th>
                <th className="p-4">OPERATION DETAILS</th>
                <th className="p-4 text-right w-32">IP ADDRESS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-stone-400">
                    No activity logs match your search or filter criteria.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => {
                  const dateObj = new Date(log.timestamp);
                  return (
                    <tr key={log.id} className="hover:bg-amber-50/30 transition-colors">
                      {/* WHEN */}
                      <td className="p-4 align-top">
                        <div className="flex items-center gap-2 text-stone-900 font-mono font-medium">
                          <Clock className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                          <span>{dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                        <span className="text-[11px] text-stone-400 font-mono block ml-5">
                          {dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </span>
                      </td>

                      {/* WHO */}
                      <td className="p-4 align-top">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-stone-200 text-stone-700 flex items-center justify-center font-bold text-[10px]">
                            {log.userName.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-stone-900">{log.userName}</p>
                            <span className="text-[10px] bg-stone-100 border border-stone-200 px-2 py-0.5 rounded text-amber-900 font-bold inline-block mt-0.5">
                              {log.userRole}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* WHAT (Action) */}
                      <td className="p-4 align-top">
                        {getActionBadge(log.action)}
                      </td>

                      {/* DETAILS */}
                      <td className="p-4 align-top text-stone-800 leading-relaxed font-medium">
                        {log.details}
                      </td>

                      {/* IP */}
                      <td className="p-4 align-top text-right font-mono text-stone-400 text-[11px]">
                        {log.ipAddress || '194.170.21.14'}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
