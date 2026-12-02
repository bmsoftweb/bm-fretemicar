import { NextRequest, NextResponse } from '../../../../../server/next-server.js';
import { sessao } from '../../../../../lib/auth.js';
import { lancarSoFinanceiro } from '../../../../../lib/processo.js';

/** Gera só a conta a pagar de um CT-e já lançado sem financeiro; corpo { obs } (1ª linha de observação dela) */
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const s = await sessao();
  const { id } = await params;
  const b = (await req.json().catch(() => null)) || {};
  return NextResponse.json(await lancarSoFinanceiro(Number(id), s.empresaId, String(b.obs ?? '')));
}
