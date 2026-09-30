import { CalendarDays, MapPin, Radio, Search, Users } from "lucide-react";

export function TelemetryMockup({ compact = false }: { compact?: boolean }) {
  return (
    <div className="relative w-full overflow-hidden rounded-[1.15rem] border border-white/10 bg-[#070d18] shadow-soft sm:rounded-[1.4rem]">
      <div className="flex items-center justify-between gap-3 border-b border-white/8 px-3 py-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-techBlue" />
          <span className="truncate text-[11px] font-semibold text-ivory sm:text-xs">Norte • Telemetria</span>
        </div>
        <span className="shrink-0 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-[10px] text-emerald-300">
          online
        </span>
      </div>

      <div className={`grid ${compact ? "gap-3 p-3 sm:p-4" : "gap-4 p-3 sm:p-5 lg:grid-cols-[1fr_0.46fr]"}`}>
        <div className="relative min-h-[150px] overflow-hidden rounded-2xl border border-white/8 bg-[#0a101a] sm:min-h-[190px]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_46%_44%,rgba(37,99,235,0.22),transparent_21%),radial-gradient(circle_at_60%_55%,rgba(47,128,237,0.14),transparent_18%)]" />
          <svg className="absolute inset-0 h-full w-full opacity-55" viewBox="0 0 520 320">
            <path d="M138 42 C110 76 110 132 142 164 C173 196 158 240 202 268 C245 297 294 274 314 236 C333 198 392 190 394 140 C396 92 344 77 308 50 C272 22 178 6 138 42Z" fill="none" stroke="rgba(120,160,255,.32)" strokeWidth="2" />
            <path d="M174 84 C208 112 226 148 210 190 C198 224 222 244 252 244 C288 244 294 206 326 190 C356 174 352 128 326 108 C298 86 254 72 220 62" fill="none" stroke="rgba(200,220,255,.16)" strokeWidth="1.5" />
            <path d="M96 244 C160 212 218 210 284 232 C332 248 378 238 430 206" fill="none" stroke="rgba(255,255,255,.11)" strokeDasharray="5 8" />
          </svg>
          {[
            ["34%", "42%", "text-techBlue"],
            ["48%", "52%", "text-emerald-400"],
            ["56%", "48%", "text-techBlue"],
            ["60%", "60%", "text-red-400"],
            ["68%", "44%", "text-techBlue"]
          ].map(([left, top, color], index) => (
            <span key={`${left}-${top}-${index}`} className="absolute flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-black/50 sm:h-7 sm:w-7" style={{ left, top }}>
              <MapPin size={13} className={color} />
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
          <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3">
            <div className="mb-2 flex items-center justify-between text-[11px] text-muted">
              <span>Veículos</span><Search size={13} />
            </div>
            <strong className="text-xl text-ivory sm:text-2xl">128</strong>
            <p className="mt-1 text-[11px] text-techBlue sm:text-xs">frota monitorada</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3">
            <div className="mb-3 flex items-center gap-2 text-xs text-muted"><Radio size={14} /> Status</div>
            {["Ligados", "Parados", "Alertas"].map((item, i) => (
              <div key={item} className="mb-2 flex items-center justify-between text-[11px] sm:text-xs">
                <span className="text-muted">{item}</span>
                <span className="text-ivory">{[84, 32, 6][i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SecretariaMockup({ compact = false }: { compact?: boolean }) {
  return (
    <div className="relative w-full overflow-hidden rounded-[1.15rem] border border-white/10 bg-[#070d18] shadow-soft sm:rounded-[1.4rem]">
      <div className="flex items-center justify-between gap-3 border-b border-white/8 px-3 py-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#5d4dff]" />
          <span className="truncate text-[11px] font-semibold text-ivory sm:text-xs">SecretarIA • Agenda</span>
        </div>
        <span className="shrink-0 text-[10px] text-muted">WhatsApp + IA</span>
      </div>

      <div className={`grid ${compact ? "gap-3 p-3 sm:p-4" : "gap-4 p-3 sm:p-5 lg:grid-cols-[0.62fr_0.38fr]"}`}>
        <div className="rounded-2xl border border-white/8 bg-[#0a101a] p-3 sm:p-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-muted sm:text-xs">julho de 2026</p>
              <h4 className="mt-1 text-xs font-semibold text-ivory sm:text-sm">Agenda operacional</h4>
            </div>
            <CalendarDays className="text-techBlue" size={18} />
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-[9px] text-muted sm:gap-1.5 sm:text-[10px]">
            {["D","S","T","Q","Q","S","S"].map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}
            {Array.from({ length: 28 }).map((_, index) => (
              <span
                key={index}
                className={`rounded-md border border-white/6 py-1.5 sm:rounded-lg sm:py-2 ${[7, 10, 16].includes(index) ? "bg-[#5d4dff]/25 text-ivory ring-1 ring-[#5d4dff]/40" : "bg-white/[0.025]"}`}
              >
                {index + 1}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
          <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3">
            <div className="mb-2 flex items-center gap-2 text-xs text-muted"><Users size={14} /> Clientes</div>
            <strong className="text-xl text-ivory sm:text-2xl">+42</strong>
            <p className="mt-1 text-[11px] text-techBlue sm:text-xs">novos contatos</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3">
            <p className="mb-2 text-xs text-muted">IA em ação</p>
            <div className="rounded-xl bg-white/[0.055] p-3 text-[11px] leading-5 text-ivory/90 sm:text-xs">
              Tenho 15:30 e 16:15 hoje. Posso reservar?
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export function OperationsMockup({ compact = false }: { compact?: boolean }) {
  return (
    <div className="relative w-full overflow-hidden rounded-[1.15rem] border border-white/10 bg-[#070d18] shadow-soft sm:rounded-[1.4rem]">
      <div className="flex items-center justify-between gap-3 border-b border-white/8 px-3 py-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-300" />
          <span className="truncate text-[11px] font-semibold text-ivory sm:text-xs">Operação • Gestão</span>
        </div>
        <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[9px] uppercase tracking-[.1em] text-white/40">hoje</span>
      </div>
      <div className={`${compact ? "p-3 sm:p-4" : "p-4 sm:p-5"}`}>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {[['Abastecimentos','24','+ 8,4%'],['Jornadas','18','12 ativas'],['Financeiro','R$ 42k','mês atual']].map(([label,value,note]) => (
            <div key={label} className="rounded-xl border border-white/8 bg-white/[0.025] p-3">
              <p className="text-[9px] text-white/35 sm:text-[10px]">{label}</p>
              <strong className="mt-2 block text-sm text-white sm:text-lg">{value}</strong>
              <p className="mt-1 text-[8px] text-cyan-300/75 sm:text-[9px]">{note}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 overflow-hidden rounded-xl border border-white/8 bg-[#09111d]">
          <div className="grid grid-cols-[1.2fr_.8fr_.8fr] border-b border-white/8 px-3 py-2 font-mono text-[8px] uppercase tracking-[.11em] text-white/25">
            <span>motorista</span><span>status</span><span>ação</span>
          </div>
          {[['João Silva','Em jornada','07:42'],['Carlos Souza','Finalizada','18:05'],['Marcos Lima','Em jornada','08:10']].map(([name,status,time], i) => (
            <div key={name} className="grid grid-cols-[1.2fr_.8fr_.8fr] items-center border-b border-white/[0.05] px-3 py-2.5 text-[9px] last:border-0 sm:text-[10px]">
              <span className="text-white/70">{name}</span>
              <span className={i === 1 ? 'text-white/35' : 'text-emerald-300'}>{status}</span>
              <span className="text-white/35">{time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
