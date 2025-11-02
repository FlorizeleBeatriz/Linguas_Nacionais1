import { type NextRequest, NextResponse } from "next/server"
import { executeQuery, executeInsert } from "@/lib/db/oracle-connection"

// GET - Listar todas as comunidades
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const search = searchParams.get("search")

    let sql = `
      SELECT 
        c.ID_COMUNIDADE, c.ID_LINGUA, c.LOC_GEOGRAFICA, c.POPULACAO,
        c.CONTEXTO_USO, c.TRADICOES_ORAIS, c.INICIATIVAS_LOCAIS,
        c.DESAFIOS_PRESERVACAO, l.NOME_OFICIAL as LINGUA_NOME
      FROM COMUNIDADE_LING c
      JOIN LINGUA_NACIONAL l ON c.ID_LINGUA = l.ID_LINGUA
    `

    const params: any[] = []

    if (search) {
      sql += ` WHERE UPPER(c.LOC_GEOGRAFICA) LIKE UPPER(:search) OR UPPER(l.NOME_OFICIAL) LIKE UPPER(:search)`
      params.push(`%${search}%`)
    }

    sql += ` ORDER BY c.LOC_GEOGRAFICA`

    const comunidades = await executeQuery(sql, params)

    if (comunidades.length === 0) {
      return NextResponse.json([], { status: 204 })
    }

    return NextResponse.json(comunidades)
  } catch (error) {
    console.error("[v0] Error fetching comunidades:", error)
    return NextResponse.json({ error: "Erro ao buscar comunidades", details: String(error) }, { status: 503 })
  }
}

// POST - Criar nova comunidade
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const sql = `
      INSERT INTO COMUNIDADE_LING (
        ID_COMUNIDADE, ID_LINGUA, LOC_GEOGRAFICA, POPULACAO,
        CONTEXTO_USO, TRADICOES_ORAIS, INICIATIVAS_LOCAIS, DESAFIOS_PRESERVACAO
      ) VALUES (
        SEQUENCE_COMUNIDADE.NEXTVAL, :lingua, :localizacao, :populacao,
        :contexto, :tradicoes, :iniciativas, :desafios
      )
    `

    const params = [
      body.id_lingua,
      body.loc_geografica,
      body.populacao,
      body.contexto_uso || null,
      body.tradicoes_orais || null,
      body.iniciativas_locais || null,
      body.desafios_preservacao || null,
    ]

    const rowsAffected = await executeInsert(sql, params)

    if (rowsAffected > 0) {
      return NextResponse.json({ success: true, message: "Comunidade criada com sucesso" }, { status: 201 })
    } else {
      return NextResponse.json({ error: "Falha ao criar comunidade" }, { status: 400 })
    }
  } catch (error) {
    console.error("[v0] Error creating comunidade:", error)
    return NextResponse.json({ error: "Erro ao criar comunidade", details: String(error) }, { status: 500 })
  }
}
