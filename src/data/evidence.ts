import type { SourceId } from './sources';

/** The evidence reel on the home page. Every figure has a source and a date. */
export const EVIDENCE: { figure: string; claim: string; source: SourceId; bar: number; kind: 'risk' | 'money' | 'shift' }[] = [
  { figure: '60%', claim: 'of AI projects without AI-ready data will be abandoned through 2026.', source: 'gartner-ai-ready-data', bar: 60, kind: 'risk' },
  { figure: '40%+', claim: 'of agentic AI projects will be cancelled by the end of 2027, on cost, unclear value or weak risk controls.', source: 'gartner-agentic-cancel', bar: 40, kind: 'risk' },
  { figure: '$746B', claim: 'forecast spending on AI services in 2027, up from $576B in 2026, heading for $1.2T by 2030.', source: 'gartner-ai-spend-2026', bar: 62, kind: 'money' },
  { figure: '59%', claim: 'of enterprises with $100M+ revenue are directing new budget to semantic layers.', source: 'futurum-semantic', bar: 59, kind: 'shift' },
  { figure: '98%', claim: 'of FinOps teams now manage AI spend, up from 31% two years earlier.', source: 'lf-finops-2026', bar: 98, kind: 'shift' },
  { figure: '40,000+', claim: 'paid Microsoft Fabric customers, growing more than 60% a year.', source: 'futurum-msft-q4', bar: 72, kind: 'shift' },
];

/** Chart data used on the thesis page. */
export const CHARTS = {
  aiSpend: {
    title: 'Worldwide AI spending',
    unit: '$T',
    rows: [
      { label: '2026', value: 2.67, note: 'about $2.67T', source: 'gartner-ai-spend-2026' as SourceId },
      { label: '2027', value: 4.0, note: 'about $4T, up 47.5%', source: 'gartner-ai-infra-2027' as SourceId, split: 0.59 },
    ],
  },
  services: {
    title: 'AI services: the pool consultants reach',
    unit: '$B',
    rows: [
      { label: '2026', value: 576, source: 'gartner-ai-spend-2026' as SourceId },
      { label: '2027', value: 746, source: 'gartner-ai-spend-2026' as SourceId },
      { label: '2030', value: 1200, source: 'gartner-ai-spend-2026' as SourceId, projected: true },
    ],
  },
  fabric: {
    title: 'Microsoft Fabric adoption',
    unit: 'organisations',
    rows: [
      { label: 'May 2025', value: 21000, source: 'bloomberg-fabric' as SourceId },
      { label: 'Early 2026', value: 31000, source: 'msdw-fabric' as SourceId },
      { label: 'Jul 2026', value: 40000, source: 'futurum-msft-q4' as SourceId },
    ],
  },
  finops: {
    title: 'FinOps teams managing AI spend',
    unit: '%',
    rows: [
      { label: 'Two years earlier', value: 31, source: 'lf-finops-2026' as SourceId },
      { label: '2026', value: 98, source: 'lf-finops-2026' as SourceId },
    ],
  },
};
