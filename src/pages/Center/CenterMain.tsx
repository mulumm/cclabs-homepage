import { useEffect, useMemo, useState } from 'react';
import {
  Target, Building2, CalendarRange, Mail, Phone, MapPin, Sparkles, Network,
  Download, FileText, Trophy, Users, ArrowUpRight
} from 'lucide-react';
import type { CenterAbout, CenterAchievement, CenterResource } from '../../types';

// 사업단 공간: 소개 / 성과 / 자료실 3개 탭
const TABS = ['About', 'Achievements', 'Resources'] as const;
type Tab = (typeof TABS)[number];


// 자료실·성과 항목의 분류 배지 색상
const BADGE: Record<string, string> = {
  seminar: 'bg-[#4dabf7]/10 text-[#4dabf7] border-[#4dabf7]/20',
  training: 'bg-green-400/10 text-green-400 border-green-400/20',
  report: 'bg-orange-400/10 text-orange-400 border-orange-400/20',
  award: 'bg-purple-400/10 text-purple-400 border-purple-400/20',
  media: 'bg-pink-400/10 text-pink-400 border-pink-400/20',
  etc: 'bg-white/5 text-gray-400 border-white/10'
};
const badgeClass = (c?: string) => BADGE[(c || 'etc').toLowerCase()] || BADGE.etc;

const CenterPage = () => {
  const [tab, setTab] = useState<Tab>('About');
  const [about, setAbout] = useState<CenterAbout | null>(null);
  const [achievements, setAchievements] = useState<CenterAchievement[]>([]);
  const [resources, setResources] = useState<CenterResource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const aboutMod = import.meta.glob<{ default: CenterAbout }>(
        '../../assets/data/center/about.json', { eager: true });
      for (const [, m] of Object.entries(aboutMod)) setAbout(m.default);

      const achMod = import.meta.glob<{ default: CenterAchievement }>(
        '../../assets/data/center/achievements/*.json', { eager: true });
      setAchievements(
        Object.values(achMod).map((m) => m.default)
          .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
      );

      const resMod = import.meta.glob<{ default: CenterResource }>(
        '../../assets/data/center/resources/*.json', { eager: true });
      setResources(
        Object.values(resMod).map((m) => m.default)
          .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
      );
    } catch (err) {
      console.error('Failed to load center data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // 헤더 드롭다운에서 #center:about 형태로 진입
  useEffect(() => {
    const parseHash = () => {
      try {
        const h = window.location.hash || '';
        if (!h.startsWith('#center')) return;
        const v = decodeURIComponent(h.slice('#center:'.length)).toLowerCase();
        const found = TABS.find((t) => t.toLowerCase() === v);
        if (found) setTab(found);
      } catch {
        // ignore
      }
    };
    parseHash();
    window.addEventListener('hashchange', parseHash);
    return () => window.removeEventListener('hashchange', parseHash);
  }, []);

  const totalFiles = useMemo(
    () => resources.reduce((n, r) => n + (r.files?.length || 0), 0),
    [resources]
  );

  const Empty = ({ text }: { text: string }) => (
    <div className="text-center py-24 bg-[#151b2b] rounded-3xl border border-white/5">
      <p className="text-gray-400 text-lg">{text}</p>
    </div>
  );

  return (
    <div className="w-full !bg-[#0f1420] pt-32 pb-24 min-h-screen !text-white" style={{ colorScheme: 'dark' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* 헤더 */}
        <div className="text-center mb-14">
          <h2 className="text-[#4dabf7] font-semibold tracking-widest uppercase text-lg mb-3">Program Center</h2>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight !text-white">
            {about?.shortName || about?.nameEn || 'Center'}
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            {about?.tagline || '사업단의 소개와 성과, 교육 자료를 공유합니다.'}
          </p>
        </div>

        {/* 탭 */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-6 py-2.5 rounded-full text-base md:text-lg font-medium transition-all duration-300 ${
                tab === t
                  ? 'bg-[#4dabf7] text-black shadow-[0_0_20px_rgba(77,171,247,0.4)]'
                  : '!bg-[#151b2b] text-gray-400 hover:!bg-[#1c2536] hover:!text-white border !border-white/5'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-24">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4dabf7] mx-auto mb-4"></div>
            <p className="text-gray-400">Loading...</p>
          </div>
        ) : tab === 'About' ? (
          /* ---------------- 사업단 소개 ---------------- */
          !about ? <Empty text="사업단 소개가 아직 등록되지 않았습니다." /> : (
            <div className="space-y-8">
              {/* 개요 */}
              <div className="!bg-[#151b2b] rounded-3xl border border-white/5 p-8 md:p-10">
                <h3 className="text-2xl font-bold !text-white mb-2">{about.name}</h3>
                {about.nameEn && <p className="text-sm text-[#4dabf7] font-medium mb-6">{about.nameEn}</p>}
                {about.overview && (
                  <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{about.overview}</p>
                )}

                {(about.period || about.funder || about.organization) && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/5">
                    {about.period && (
                      <div>
                        <div className="flex items-center gap-2 text-[#4dabf7] mb-2">
                          <CalendarRange size={15} />
                          <span className="text-xs font-bold uppercase tracking-wider">사업 기간</span>
                        </div>
                        <p className="text-gray-300 text-sm">{about.period}</p>
                      </div>
                    )}
                    {about.funder && (
                      <div>
                        <div className="flex items-center gap-2 text-[#4dabf7] mb-2">
                          <Building2 size={15} />
                          <span className="text-xs font-bold uppercase tracking-wider">지원 기관</span>
                        </div>
                        <p className="text-gray-300 text-sm">{about.funder}</p>
                      </div>
                    )}
                    {about.organization && (
                      <div>
                        <div className="flex items-center gap-2 text-[#4dabf7] mb-2">
                          <Users size={15} />
                          <span className="text-xs font-bold uppercase tracking-wider">추진 체계</span>
                        </div>
                        <p className="text-gray-300 text-sm whitespace-pre-wrap">{about.organization}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 인재의 4대 CORE 역량 */}
              {about.core && about.core.length > 0 && (
                <div className="!bg-[#151b2b] rounded-3xl border border-white/5 p-8 md:p-10">
                  <div className="flex items-center gap-2 text-[#4dabf7] mb-7">
                    <Sparkles size={18} />
                    <span className="text-xs font-bold uppercase tracking-wider">인재의 4대 CORE 역량</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {about.core.map((c, i) => (
                      <div key={i} className="relative rounded-2xl !bg-[#0f1420] border border-white/5 p-6 overflow-hidden">
                        <span className="absolute -top-3 right-3 text-7xl font-bold text-[#4dabf7]/10 select-none leading-none">
                          {c.letter}
                        </span>
                        <p className="relative text-[#4dabf7] text-sm font-bold mb-2">{c.title}</p>
                        <p className="relative text-gray-400 text-sm leading-relaxed">{c.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 추진 목표 */}
              {about.goals && about.goals.length > 0 && (
                <div className="!bg-[#151b2b] rounded-3xl border border-white/5 p-8 md:p-10">
                  <div className="flex items-center gap-2 text-[#4dabf7] mb-6">
                    <Target size={18} />
                    <span className="text-xs font-bold uppercase tracking-wider">추진 목표</span>
                  </div>
                  <ul className="space-y-4">
                    {about.goals.map((g, i) => (
                      <li key={i} className="flex items-start gap-4 text-gray-300 leading-relaxed">
                        <span className="shrink-0 w-7 h-7 rounded-lg bg-[#4dabf7]/10 border border-[#4dabf7]/20 text-[#4dabf7] text-xs font-bold flex items-center justify-center mt-0.5">
                          {i + 1}
                        </span>
                        <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 참여 기관 */}
              {about.consortium && about.consortium.length > 0 && (
                <div className="!bg-[#151b2b] rounded-3xl border border-white/5 p-8 md:p-10">
                  <div className="flex items-center gap-2 text-[#4dabf7] mb-7">
                    <Network size={18} />
                    <span className="text-xs font-bold uppercase tracking-wider">참여 기관</span>
                  </div>
                  <div className="space-y-3">
                    {about.consortium.map((o, i) => (
                      <div
                        key={i}
                        className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5 p-5 rounded-2xl !bg-[#0f1420] border border-white/5"
                      >
                        <span className="shrink-0 self-start inline-block px-3 py-1 rounded-full text-[11px] font-bold tracking-wider border border-white/10 text-gray-400 whitespace-nowrap">
                          {o.role}
                        </span>
                        <div>
                          <p className="font-bold !text-white mb-1">{o.name}</p>
                          {o.description && (
                            <p className="text-gray-400 text-sm leading-relaxed">{o.description}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 연락처 */}
              {about.contact && (about.contact.email || about.contact.phone || about.contact.address) && (
                <div className="!bg-[#151b2b] rounded-3xl border border-white/5 p-8 md:p-10">
                  <div className="flex items-center gap-2 text-[#4dabf7] mb-6">
                    <Mail size={18} />
                    <span className="text-xs font-bold uppercase tracking-wider">문의</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {about.contact.email && (
                      <div className="flex items-center gap-3">
                        <Mail size={16} className="text-gray-500 shrink-0" />
                        <span className="text-gray-300 font-mono text-sm break-all">{about.contact.email}</span>
                      </div>
                    )}
                    {about.contact.phone && (
                      <div className="flex items-center gap-3">
                        <Phone size={16} className="text-gray-500 shrink-0" />
                        <span className="text-gray-300 font-mono text-sm">{about.contact.phone}</span>
                      </div>
                    )}
                    {about.contact.address && (
                      <div className="flex items-center gap-3">
                        <MapPin size={16} className="text-gray-500 shrink-0" />
                        <span className="text-gray-300 text-sm">{about.contact.address}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )
        ) : tab === 'Achievements' ? (
          /* ---------------- 사업성과 ---------------- */
          achievements.length === 0 ? <Empty text="등록된 사업성과가 없습니다." /> : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievements.map((a, i) => (
                <div
                  key={a.title || i}
                  className="group !bg-[#151b2b] rounded-3xl border border-white/5 hover:border-[#4dabf7]/30 transition-all duration-300 p-8 flex flex-col"
                >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold tracking-wider border ${badgeClass(a.category)}`}>
                      {(a.category || 'ETC').toUpperCase()}
                    </span>
                    <span className="text-xs text-gray-500 font-mono">{a.date}</span>
                  </div>

                  <h3 className="text-xl font-bold !text-white mb-3 leading-snug group-hover:!text-[#4dabf7] transition-colors">
                    {a.title}
                  </h3>
                  {a.summary && (
                    <p className="text-gray-400 text-sm leading-relaxed flex-grow whitespace-pre-wrap">{a.summary}</p>
                  )}

                  {a.metrics && a.metrics.length > 0 && (
                    <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-white/5">
                      {a.metrics.map((m, j) => (
                        <div key={j} className="px-3 py-2 rounded-xl bg-[#0f1420] border border-white/5">
                          <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-0.5">{m.label}</p>
                          <p className="text-base font-bold !text-white">{m.value}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {a.link && (
                    <a
                      href={a.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm text-[#4dabf7] hover:!text-white transition-colors"
                    >
                      <span className="font-medium">자세히 보기</span>
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )
        ) : (
          /* ---------------- 자료실 ---------------- */
          resources.length === 0 ? <Empty text="등록된 자료가 없습니다." /> : (
            <>
              <p className="text-sm text-gray-500 mb-6 text-right">
                자료 {resources.length}건 · 첨부파일 {totalFiles}개
              </p>
              <div className="space-y-5">
                {resources.map((r, i) => (
                  <div
                    key={r.title || i}
                    className="!bg-[#151b2b] rounded-3xl border border-white/5 hover:border-[#4dabf7]/20 transition-all duration-300 p-8"
                  >
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold tracking-wider border ${badgeClass(r.category)}`}>
                        {(r.category || 'ETC').toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-500 font-mono">{r.date}</span>
                      {r.host && <span className="text-xs text-gray-500">· {r.host}</span>}
                    </div>

                    <h3 className="text-xl font-bold !text-white mb-3 leading-snug">{r.title}</h3>
                    {r.description && (
                      <p className="text-gray-400 text-sm leading-relaxed whitespace-pre-wrap mb-6">{r.description}</p>
                    )}

                    {r.files && r.files.length > 0 ? (
                      <div className="flex flex-wrap gap-3">
                        {r.files.map((f, j) => (
                          <a
                            key={j}
                            href={`/uploads/center/${encodeURIComponent(f.file)}`}
                            download={f.file}
                            className="group/dl inline-flex items-center gap-3 px-4 py-3 rounded-xl !bg-[#0f1420] border !border-white/10 hover:!border-[#4dabf7]/50 transition-all duration-300"
                          >
                            <FileText size={16} className="text-[#4dabf7] shrink-0" />
                            <span className="text-sm text-gray-200 group-hover/dl:!text-white transition-colors">
                              {f.label || f.file}
                            </span>
                            {f.size && <span className="text-xs text-gray-600 font-mono">{f.size}</span>}
                            <Download size={15} className="text-gray-500 group-hover/dl:text-[#4dabf7] transition-colors" />
                          </a>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-600 text-sm italic">자료 준비 중입니다.</p>
                    )}
                  </div>
                ))}
              </div>
            </>
          )
        )}

        {/* 성과 탭이 비어 있지 않을 때만 아래 요약 노출 */}
        {!loading && tab === 'Achievements' && achievements.length > 0 && (
          <div className="mt-16 flex items-center justify-center gap-3 text-gray-500 text-sm">
            <Trophy size={16} className="text-[#4dabf7]" />
            <span>총 {achievements.length}건의 사업성과</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default CenterPage;
