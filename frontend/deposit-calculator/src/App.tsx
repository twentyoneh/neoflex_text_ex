import { useMemo, useState } from 'react';
import { calculateDeposit } from './api';

type FieldErrors = Partial<Record<'amount' | 'months' | 'rate', string>>;

function formatRub(value: number) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 2,
  }).format(value);
}

function formatNumber2(value: number) {
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export default function App() {
  const [amount, setAmount] = useState('100000');
  const [months, setMonths] = useState('12');
  const [rate, setRate] = useState('8.5');

  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ total: number; profit: number } | null>(null);

  const parsed = useMemo(() => {
    // разрешим ввод с запятой: "8,5"
    const a = Number(amount.replace(',', '.'));
    const m = Number(months.replace(',', '.'));
    const r = Number(rate.replace(',', '.'));
    return { a, m, r };
  }, [amount, months, rate]);

  function validate(): boolean {
    const e: FieldErrors = {};

    if (!Number.isFinite(parsed.a) || parsed.a <= 0) e.amount = 'Введите число больше 0';
    if (!Number.isFinite(parsed.m) || parsed.m <= 0) e.months = 'Введите число больше 0';
    if (!Number.isFinite(parsed.r) || parsed.r <= 0) e.rate = 'Введите число больше 0';

    // можно слегка приблизить к ТЗ (не обязательно, но полезно)
    if (Number.isFinite(parsed.a) && (parsed.a < 1000 || parsed.a > 10_000_000))
      e.amount = 'Сумма: от 1 000 до 10 000 000';
    if (Number.isFinite(parsed.m) && (!Number.isInteger(parsed.m) || parsed.m < 1 || parsed.m > 60))
      e.months = 'Срок: целое число от 1 до 60';
    if (Number.isFinite(parsed.r) && (parsed.r < 1 || parsed.r > 20))
      e.rate = 'Ставка: от 1% до 20%';

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);

    if (!validate()) return;

    setLoading(true);
    setResult(null);

    try {
      const data = await calculateDeposit({
        amount: parsed.a,
        month: Math.trunc(parsed.m),
        rate: parsed.r,
      });
      setResult(data);
    } catch (err: any) {
      setServerError(err?.message || 'Неизвестная ошибка');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 520, margin: '40px auto', fontFamily: 'system-ui, sans-serif' }}>
      <h2 style={{ marginBottom: 16 }}>Калькулятор вклада</h2>

      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12, padding: 16, border: '1px solid #ddd', borderRadius: 12 }}>
        <label style={{ display: 'grid', gap: 6 }}>
          <span>Сумма вклада:</span>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            inputMode="decimal"
            placeholder="100000"
            style={{ padding: 10, borderRadius: 10, border: '1px solid #ccc' }}
          />
          {errors.amount && <span style={{ color: 'crimson', fontSize: 13 }}>{errors.amount}</span>}
        </label>

        <label style={{ display: 'grid', gap: 6 }}>
          <span>Срок (месяцы):</span>
          <input
            value={months}
            onChange={(e) => setMonths(e.target.value)}
            inputMode="numeric"
            placeholder="12"
            style={{ padding: 10, borderRadius: 10, border: '1px solid #ccc' }}
          />
          {errors.months && <span style={{ color: 'crimson', fontSize: 13 }}>{errors.months}</span>}
        </label>

        <label style={{ display: 'grid', gap: 6 }}>
          <span>Годовая ставка (%):</span>
          <input
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            inputMode="decimal"
            placeholder="8.5"
            style={{ padding: 10, borderRadius: 10, border: '1px solid #ccc' }}
          />
          {errors.rate && <span style={{ color: 'crimson', fontSize: 13 }}>{errors.rate}</span>}
        </label>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '12px 14px',
            borderRadius: 12,
            border: '1px solid #222',
            background: loading ? '#f3f3f3' : '#fff',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontWeight: 600,
          }}
        >
          {loading ? 'Считаю…' : 'Рассчитать'}
        </button>

        {serverError && (
          <div style={{ marginTop: 4, color: 'crimson' }}>
            Ошибка: {serverError}
          </div>
        )}
      </form>

      <div style={{ marginTop: 18, padding: 16, border: '1px solid #eee', borderRadius: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span>Начальная сумма:</span>
          <b>{Number.isFinite(parsed.a) ? formatRub(parsed.a) : '—'}</b>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span>Итоговая сумма:</span>
          <b>{result ? `${formatNumber2(result.total)} ₽` : '—'}</b>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Доход:</span>
          <b>{result ? `${formatNumber2(result.profit)} ₽` : '—'}</b>
        </div>
      </div>
    </div>
  );
}
