import { createHash } from 'node:crypto';

type LeadRequest = { action?: unknown; name?: unknown; whatsapp?: unknown; governorate?: unknown; leadId?: unknown; rowNumber?: unknown; result?: unknown };
type LeadResponse = { success: boolean; duplicate?: boolean; leadId?: string; rowNumber?: number; error?: string };

const GOVERNORATES = new Set(['أبين', 'عدن', 'البيضاء', 'الحديدة', 'الجوف', 'المحويت', 'المهرة', 'عمران', 'ذمار', 'حضرموت', 'حجة', 'إب', 'لحج', 'مأرب', 'ريمة', 'صعدة', 'صنعاء', 'شبوة', 'سقطرى', 'تعز', 'الضالع']);
const ALLOWED_RESULTS = new Set(['عادية', 'دهنية', 'جافة', 'مختلطة']);

function json(res: any, status: number, body: LeadResponse) { res.status(status).setHeader('Content-Type', 'application/json'); return res.end(JSON.stringify(body)); }
function normalizeBody(body: unknown): LeadRequest { if (typeof body === 'string') { try { return JSON.parse(body) as LeadRequest; } catch { return {}; } } return (body || {}) as LeadRequest; }
function opaqueLeadId(phoneDigits: string) { const secret = process.env.SKIN_TEST_LEAD_ID_SECRET || 'wud-skin-test-lead-v1'; return `wud_${createHash('sha256').update(`${secret}:${phoneDigits}`).digest('hex').slice(0, 32)}`; }
function asRowNumber(value: unknown) { const row = typeof value === 'number' ? value : Number(value); return Number.isInteger(row) && row > 1 ? row : null; }

async function postToMake(webhookUrl: string, payload: Record<string, unknown>) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    return await fetch(webhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Lead-Event': `skin-test.${payload.action}`, 'X-Idempotency-Key': `skin-test:${payload.leadId || payload.whatsapp || payload.rowNumber}` }, body: JSON.stringify(payload), signal: controller.signal });
  } finally { clearTimeout(timeout); }
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return json(res, 405, { success: false, error: 'Method not allowed' }); }
  const body = normalizeBody(req.body);
  const action = body.action === 'update' ? 'update' : 'register';
  const webhookUrl = process.env.SKIN_TEST_LEADS_WEBHOOK_URL;
  if (!webhookUrl) return json(res, 503, { success: false, error: 'خدمة التسجيل غير مهيأة حالياً.' });

  if (action === 'update') {
    const leadId = typeof body.leadId === 'string' ? body.leadId.trim() : '';
    const rowNumber = asRowNumber(body.rowNumber);
    const result = typeof body.result === 'string' ? body.result.trim() : '';
    if (!/^wud_[a-f0-9]{32}$/.test(leadId) || !rowNumber || !ALLOWED_RESULTS.has(result)) return json(res, 400, { success: false, error: 'بيانات نتيجة الاختبار غير صالحة.' });
    try {
      const response = await postToMake(webhookUrl, { action, leadId, rowNumber, result });
      const makeActualStatus = response.headers.get('make-actual-status');
      if (!response.ok && makeActualStatus !== '200') return json(res, 502, { success: false, error: 'تعذر حفظ نتيجة الاختبار حالياً.' });
      return json(res, 200, { success: true, leadId, rowNumber });
    } catch (error: any) { console.error('[WUD Skin Test] result update failed:', error?.message || error); return json(res, 502, { success: false, error: 'تعذر حفظ نتيجة الاختبار حالياً.' }); }
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const whatsapp = typeof body.whatsapp === 'string' ? body.whatsapp.replace(/[^\d+]/g, '') : '';
  const governorate = typeof body.governorate === 'string' ? body.governorate.trim() : '';
  if (name.length < 2 || !/\p{L}/u.test(name)) return json(res, 400, { success: false, error: 'الاسم غير صالح.' });
  if (!/^\+[1-9]\d{7,14}$/.test(whatsapp)) return json(res, 400, { success: false, error: 'رقم واتساب غير صالح.' });
  if (!GOVERNORATES.has(governorate)) return json(res, 400, { success: false, error: 'المحافظة غير صالحة.' });
  const leadId = opaqueLeadId(whatsapp.replace(/\D/g, ''));
  try {
    const response = await postToMake(webhookUrl, { action: 'register', leadId, name, whatsapp, governorate });
    const responseBody = await response.json().catch(() => ({}));
    const rowNumber = asRowNumber(responseBody.rowNumber);
    if (!response.ok || responseBody.success !== true || !rowNumber) return json(res, 502, { success: false, error: 'تعذر تسجيل البيانات في الوقت الحالي.' });
    return json(res, 200, { success: true, duplicate: responseBody.duplicate === true, leadId, rowNumber });
  } catch (error: any) { console.error('[WUD Skin Test] lead registration failed:', error?.message || error); return json(res, 502, { success: false, error: 'تعذر تسجيل البيانات في الوقت الحالي.' }); }
}
