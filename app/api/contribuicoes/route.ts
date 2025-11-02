import { type NextRequest, NextResponse } from "next/server"
import { executeQuery, executeInsert } from "@/lib/db/oracle-connection"

// GET - Listar todas as contribuições
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get("status")

    let sql = `
      SELECT 
        c.ID_CONTRIBUICAO, c.ID_LINGUA, c.TIPO_CONTRIBUICAO,
        c.CONTEXTO_CULTURAL, c.IDENTIFICACAO_CONTRIBUENTE,
        c.DATA_REGISTRO, c.METOD_COLETA, c.VALIDACAO_ESPECIALISTA,
        c.CONSENTIMENTO_USO, l.NOME_OFICIAL as LINGUA_NOME
      FROM CONTRIBUICAO_COMUNITARIA c
      JOIN LINGUA_NACIONAL l ON c.ID_LINGUA = l.ID_LINGUA
      WHERE 1=1
    `

    const params: any[] = []

    if (status === "pendente") {
      sql += ` AND c.VALIDACAO_ESPECIALISTA IS NULL`
    } else if (status === "aprovada") {
      sql += ` AND c.VALIDACAO_ESPECIALISTA = 1`
    } else if (status === "rejeitada") {
      sql += ` AND c.VALIDACAO_ESPECIALISTA = 0`
    }

    sql += ` ORDER BY c.DATA_REGISTRO DESC`

    const contribuicoes = await executeQuery(sql, params)

    if (contribuicoes.length === 0) {
      return NextResponse.json([], { status: 204 })
    }

    return NextResponse.json(contribuicoes)
  } catch (error) {
    console.error("[v0] Error fetching contribuicoes:", error)
    return NextResponse.json({ error: "Erro ao buscar contribuições", details: String(error) }, { status: 503 })
  }
}

// POST - Criar nova contribuição
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const sql = `
      INSERT INTO CONTRIBUICAO_COMUNITARIA (
        ID_CONTRIBUICAO, ID_LINGUA, TIPO_CONTRIBUICAO,
        CONTEXTO_CULTURAL, IDENTIFICACAO_CONTRIBUENTE,
        DATA_REGISTRO, METOD_COLETA, CONSENTIMENTO_USO
      ) VALUES (
        SEQUENCE_CONTRIBUICAO.NEXTVAL, :lingua, :tipo,
        :contexto, :contribuente, SYSDATE, :metodologia, :consentimento
      )
    `

    const params = [
      body.id_lingua,
      body.tipo_contribuicao,
      body.contexto_cultural || null,
      body.identificacao_contribuente || null,
      body.metod_coleta || null,
      body.consentimento_uso || 1,
    ]

    const rowsAffected = await executeInsert(sql, params)

    if (rowsAffected > 0) {
      return NextResponse.json({ success: true, message: "Contribuição criada com sucesso" }, { status: 201 })
    } else {
      return NextResponse.json({ error: "Falha ao criar contribuição" }, { status: 400 })
    }
  } catch (error) {
    console.error("[v0] Error creating contribuicao:", error)
    return NextResponse.json({ error: "Erro ao criar contribuição", details: String(error) }, { status: 500 })
  }
}
