import { NextResponse } from 'next/server'
import { executeQuery } from '@/lib/db/oracle-connection'

export async function GET() {
  try {
    // Teste com uma query muito simples
    const result = await executeQuery('SELECT 1 as TEST FROM DUAL')
    
    return NextResponse.json({ 
      success: true, 
      message: '✅ Conexão Oracle funcionando!',
      data: result 
    })
  } catch (error: any) {
    return NextResponse.json({ 
      success: false,
      error: error.message,
      suggestion: 'Verifique se o Oracle está rodando e se as credenciais estão corretas'
    }, { status: 500 })
  }
}