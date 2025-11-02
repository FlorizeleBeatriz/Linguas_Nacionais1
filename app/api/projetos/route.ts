import { type NextRequest, NextResponse } from "next/server"
import { executeQuery, executeInsert } from "@/lib/db/oracle-connection"

// GET - Listar todos os projetos
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const search = searchParams.get("search")

    let sql = `
      SELECT 
        p.ID_PROJECTO, p.ID_COMUNIDADE, p.ID_RECURSO_LING, p.NOME_PROJECTO,
        p.OBJETIVO_PROJETO, p.PUBLICO_ALVO, p.METODOLOGIA_PEDAGOGICA,
        p.DURACAO, p.RESULTADOS_ESPERADOS, p.INDICADORES_AVALIACAO,
        c.LOC_GEOGRAFICA as COMUNIDADE_NOME
      FROM PROJ_ED p
      JOIN COMUNIDADE_LING c ON p.ID_COMUNIDADE = c.ID_COMUNIDADE
    `

    const params: any[] = []

    if (search) {
      sql += ` WHERE UPPER(p.NOME_PROJECTO) LIKE UPPER(:search) OR UPPER(p.PUBLICO_ALVO) LIKE UPPER(:search)`
      params.push(`%${search}%`)
    }

    sql += ` ORDER BY p.NOME_PROJECTO`

    const projetos = await executeQuery(sql, params)

    if (projetos.length === 0) {
      return NextResponse.json([], { status: 204 })
    }

    return NextResponse.json(projetos)
  } catch (error) {
    console.error("[v0] Error fetching projetos:", error)
    return NextResponse.json({ error: "Erro ao buscar projetos", details: String(error) }, { status: 503 })
  }
}

// POST - Criar novo projeto
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const sql = `
      INSERT INTO PROJ_ED (
        ID_PROJECTO, ID_COMUNIDADE, ID_RECURSO_LING, NOME_PROJECTO,
        OBJETIVO_PROJETO, PUBLICO_ALVO, METODOLOGIA_PEDAGOGICA,
        DURACAO, RESULTADOS_ESPERADOS, INDICADORES_AVALIACAO
      ) VALUES (
        SEQUENCE_PROJETO.NEXTVAL, :comunidade, :recurso, :nome,
        :objetivo, :publico, :metodologia, :duracao, :resultados, :indicadores
      )
    `

    const params = [
      body.id_comunidade,
      body.id_recurso_ling || null,
      body.nome_projecto,
      body.objetivo_projeto || null,
      body.publico_alvo || null,
      body.metodologia_pedagogica || null,
      body.duracao || null,
      body.resultados_esperados || null,
      body.indicadores_avaliacao || null,
    ]

    const rowsAffected = await executeInsert(sql, params)

    if (rowsAffected > 0) {
      return NextResponse.json({ success: true, message: "Projeto criado com sucesso" }, { status: 201 })
    } else {
      return NextResponse.json({ error: "Falha ao criar projeto" }, { status: 400 })
    }
  } catch (error) {
    console.error("[v0] Error creating projeto:", error)
    return NextResponse.json({ error: "Erro ao criar projeto", details: String(error) }, { status: 500 })
  }
}
