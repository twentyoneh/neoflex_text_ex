export type CalculateRequest = {
    amount: number;
    month: number;
    rate: number;
};

export type CalculateResponse = {
    total: number;
    profit: number;
};

export async function calculateDeposit(payload:CalculateRequest ): Promise<CalculateResponse> {
    const res = await fetch('/api/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    })
    if(!res.ok){
        const text = await res.text().catch(() => '');
        throw new Error(text || 'Ошибка сервера: ${res.status}');
    }

    return res.json();
};