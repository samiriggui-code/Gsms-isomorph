import { Handle, Position } from '@xyflow/react';

const labels: Record<string, string> = {
  call: 'Appel',
  calendar_event: 'Calendrier',
  email_thread: 'Mail',
  crm_company: 'Société',
  crm_contact: 'Contact',
  crm_pipeline: 'Pipeline',
  channel: 'Canal',
  initiative: 'Tâche',
  agent_session: 'Agent',
  database: 'Base',
  document: 'Document',
};

export function EntityNode({ data }: { data: { type: string; id: string } }) {
  return (
    <div className="w-[220px] rounded-[20px] border border-white/45 bg-white/25 px-3.5 py-3 text-[13px] text-[#1c1915] shadow-[0_24px_50px_-28px_rgba(70,48,20,0.4),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-2xl">
      <Handle type="target" position={Position.Left} className="!size-2 !border-0 !bg-[#1c1915]/50" />
      <div className="text-[10px] font-medium tracking-[0.14em] text-[#1c1915]/45">
        {labels[data.type] ?? data.type}
      </div>
      <div className="mt-1 font-medium">{data.id}</div>
      <Handle type="source" position={Position.Right} className="!size-2 !border-0 !bg-[#1c1915]/50" />
    </div>
  );
}
