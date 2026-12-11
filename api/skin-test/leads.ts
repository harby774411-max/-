type LeadRequest = { name?: unknown; whatsapp?: unknown; governorate?: unknown };

type LeadResponse = { success: boolean; duplicate?: boolean; error?: string };

const leadKeys: Map<string, number> = (globalThis as typeof globalThis & { __wudSkinLeadKeys?: Map<string, number> }).__wudSkinLeadKeys ||= new Map();
const GOVERNORATES = new Set(['أبين', 'عدن', 'البيضاء', 'الحديدة', 'الجوف', 'المحويت', 'المهرة', 'عمران', 'ذمار', 'حضرموت', 'حجة', 'إب', 'لحج', 'مأرب', 'ريمة', 'صعدة', 'صنعاء', 'شبوة', 'سقطرى', 'تعز', 'الضالع']);

function json(res: any, status: number, body: LeadResponse) {
  res.status(status).setHeader('Content-Type', 'application/json');
  return res.end(JSON.stringify(body));
}

function normalizeBody(body: unknown): LeadRequest {
  if (typeof body === 'string') {
    try { return JSON.parse(body) as LeadRequest; } catch { return {}; }
  }
  return (body || {}) as LeadRequest;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return json(res, 405, { success: false, error: 'Method not allowed' });
  }
  const body = normalizeBody(req.body);
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const whatsapp = typeof body.whatsapp === 'string' ? body.whatsapp.replace(/[^\d+]/g, '') : '';
  const governorate = typeof body.governorate === 'string' ? body.governorate.trim() : '';
  if (name.length < 2 || !/\p{L}/u.test(name)) return json(res, 400, { success: false, error: 'الاسم غير صالح.' });
  if (!/^\+[1-9]\d{7,14}$/.test(whatsapp)) return json(res, 400, { success: false, error: 'رقم واتساب غير صالح.' });
  if (!GOVERNORATES.has(governorate)) return json(res, 400, { success: false, error: 'المحافظة غير صالحة.' });

  const key = whatsapp.replace(/\D/g, '');
  const previous = leadKeys.get(key);
  if (previous && Date.now() - previous < 1000 * 60 * 60 * 24 * 30) return json(res, 200, { success: true, duplicate: true });
  const webhookUrl = process.env.SKIN_TEST_LEADS_WEBHOOK_URL;
  if (!webhookUrl) return json(res, 503, { success: false, error: 'خدمة التسجيل غير مهيأة حالياً.' });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Lead-Event': 'skin-test.started', 'X-Idempotency-Key': `skin-test:${key}` },
      body: JSON.stringify({ name, whatsapp, governorate }),
      signal: controller.signal,
    });
    if (!response.ok) return json(res, 502, { success: false, error: 'تعذر تسجيل البيانات في الوقت الحالي.' });
    leadKeys.set(key, Date.now());
    return json(res, 200, { success: true });
  } catch (error: any) {
    console.error('[WUD Skin Test] lead registration failed:', error?.message || error);
    return json(res, 502, { success: false, error: 'تعذر تسجيل البيانات في الوقت الحالي.' });
  } finally { clearTimeout(timeout); }
}
