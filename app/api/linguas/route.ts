import { NextResponse } from 'next/server'
import { executeQuery } from '@/lib/db/oracle-connection'
import type { LinguaNacional } from '@/lib/db/types'

export async function GET() {
  try {
    // ✅ CORREÇÃO: executeQuery agora retorna um array diretamente
    const linguas = await executeQuery<LinguaNacional>(
      'SELECT * FROM LINGUA_NACIONAL ORDER BY NOME_OFICIAL'
    )

    // ✅ Agora podemos retornar o array diretamente
    return NextResponse.json(linguas)
    
  } catch (error: any) {
    console.error('❌ Error fetching languages:', error)
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}