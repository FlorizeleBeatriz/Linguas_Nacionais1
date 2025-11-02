import { type NextRequest, NextResponse } from "next/server"
import { executeQuery } from "@/lib/db/oracle-connection"

// GET - Estatísticas gerais da plataforma
export async function GET(request: NextRequest) {
  try {
    // Total de línguas
    const totalLinguasResult = await executeQuery<{ TOTAL: number }>(`SELECT COUNT(*) as TOTAL FROM LINGUA_NACIONAL`)

    // Total de comunidades
    const totalComunidadesResult = await executeQuery<{ TOTAL: number }>(
      `SELECT COUNT(*) as TOTAL FROM COMUNIDADE_LING`,
    )

    // Total de recursos
    const totalRecursosResult = await executeQuery<{ TOTAL: number }>(`SELECT COUNT(*) as TOTAL FROM RECURSO_LING`)

    // Total de projetos
    const totalProjetosResult = await executeQuery<{ TOTAL: number }>(`SELECT COUNT(*) as TOTAL FROM PROJ_ED`)

    // Total de contribuições pendentes
    const contribuicoesPendentesResult = await executeQuery<{ TOTAL: number }>(
      `SELECT COUNT(*) as TOTAL FROM CONTRIBUICAO_COMUNITARIA WHERE VALIDACAO_ESPECIALISTA IS NULL`,
    )

    // Línguas por status de vitalidade
    const linguasPorStatusResult = await executeQuery<{ STATUS: string; TOTAL: number }>(
      `SELECT STATUS_VITALIDADE as STATUS, COUNT(*) as TOTAL 
       FROM LINGUA_NACIONAL 
       GROUP BY STATUS_VITALIDADE 
       ORDER BY TOTAL DESC`,
    )

    // Recursos por tipo
    const recursosPorTipoResult = await executeQuery<{ TIPO: string; TOTAL: number }>(
      `SELECT TIPO, COUNT(*) as TOTAL 
       FROM RECURSO_LING 
       WHERE TIPO IS NOT NULL
       GROUP BY TIPO 
       ORDER BY TOTAL DESC`,
    )

    const estatisticas = {
      totais: {
        linguas: totalLinguasResult[0]?.TOTAL || 0,
        comunidades: totalComunidadesResult[0]?.TOTAL || 0,
        recursos: totalRecursosResult[0]?.TOTAL || 0,
        projetos: totalProjetosResult[0]?.TOTAL || 0,
        contribuicoes_pendentes: contribuicoesPendentesResult[0]?.TOTAL || 0,
      },
      linguas_por_status: linguasPorStatusResult,
      recursos_por_tipo: recursosPorTipoResult,
    }

    return NextResponse.json(estatisticas)
  } catch (error) {
    console.error("[v0] Error fetching estatisticas:", error)
    return NextResponse.json({ error: "Erro ao buscar estatísticas", details: String(error) }, { status: 503 })
  }
}
