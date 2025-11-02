import { type NextRequest, NextResponse } from "next/server"
import { executeQuery, executeInsert } from "@/lib/db/oracle-connection"

// GET - Listar todos os recursos
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const search = searchParams.get("search")
    const tipo = searchParams.get("tipo")

    let sql = `
      SELECT 
        r.ID_RECURSO, r.ID_LINGUA, r.ID_COMUNIDADE, r.TIPO, r.AUTOR,
        r.DATA_CRIACAO, r.METODOLOGIA_UTILIZADA, r.FORMATO_DIGITAL,
        r.LICENSA_USO, r.AVALIACAO_QUALIDADE,
        l.NOME_OFICIAL as LINGUA_NOME
      FROM RECURSO_LING r
      JOIN LINGUA_NACIONAL l ON r.ID_LINGUA = l.ID_LINGUA
      WHERE 1=1
    `

    const params: any[] = []

    if (search) {
      sql += ` AND (UPPER(r.TIPO) LIKE UPPER(:search) OR UPPER(r.AUTOR) LIKE UPPER(:search))`
      params.push(`%${search}%`)
    }

    if (tipo) {
      sql += ` AND r.TIPO = :tipo`
      params.push(tipo)
    }

    sql += ` ORDER BY r.DATA_CRIACAO DESC`

    const recursos = await executeQuery(sql, params)

    if (recursos.length === 0) {
      return NextResponse.json([], { status: 204 })
    }

    return NextResponse.json(recursos)
  } catch (error) {
    console.error("[v0] Error fetching recursos:", error)
    return NextResponse.json({ error: "Erro ao buscar recursos", details: String(error) }, { status: 503 })
  }
}

// POST - Criar novo recurso
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const sql = `
      INSERT INTO RECURSO_LING (
        ID_RECURSO, ID_LINGUA, ID_COMUNIDADE, TIPO, AUTOR,
        DATA_CRIACAO, METODOLOGIA_UTILIZADA, FORMATO_DIGITAL,
        LICENSA_USO, AVALIACAO_QUALIDADE
      ) VALUES (
        SEQUENCE_RECURSO.NEXTVAL, :lingua, :comunidade, :tipo, :autor,
        SYSDATE, :metodologia, :formato, :licenca, :avaliacao
      )
    `

    const params = [
      body.id_lingua,
      body.id_comunidade || null,
      body.tipo,
      body.autor,
      body.metodologia_utilizada || null,
      body.formato_digital || null,
      body.licensa_uso || null,
      body.avaliacao_qualidade || null,
    ]

    const rowsAffected = await executeInsert(sql, params)

    if (rowsAffected > 0) {
      return NextResponse.json({ success: true, message: "Recurso criado com sucesso" }, { status: 201 })
    } else {
      return NextResponse.json({ error: "Falha ao criar recurso" }, { status: 400 })
    }
  } catch (error) {
    console.error("[v0] Error creating recurso:", error)
    return NextResponse.json({ error: "Erro ao criar recurso", details: String(error) }, { status: 500 })
  }
}
