import { type NextRequest, NextResponse } from "next/server"
import { executeQuery, executeInsert } from "@/lib/db/oracle-connection"

// GET - Listar todas as variantes
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const linguaId = searchParams.get("lingua_id")

    let sql = `
      SELECT 
        v.ID_VARIANTE, v.NOME, v.ID_LINGUA,
        l.NOME_OFICIAL as LINGUA_NOME
      FROM VARIANTE_DIALETAL v
      JOIN LINGUA_NACIONAL l ON v.ID_LINGUA = l.ID_LINGUA
    `

    const params: any[] = []

    if (linguaId) {
      sql += ` WHERE v.ID_LINGUA = :lingua_id`
      params.push(linguaId)
    }

    sql += ` ORDER BY v.NOME`

    const variantes = await executeQuery(sql, params)

    if (variantes.length === 0) {
      return NextResponse.json([], { status: 204 })
    }

    return NextResponse.json(variantes)
  } catch (error) {
    console.error("[v0] Error fetching variantes:", error)
    return NextResponse.json({ error: "Erro ao buscar variantes", details: String(error) }, { status: 503 })
  }
}

// POST - Criar nova variante
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const sql = `
      INSERT INTO VARIANTE_DIALETAL (
        ID_VARIANTE, NOME, ID_LINGUA
      ) VALUES (
        SEQUENCE_VARIANTE.NEXTVAL, :nome, :lingua
      )
    `

    const params = [body.nome, body.id_lingua]

    const rowsAffected = await executeInsert(sql, params)

    if (rowsAffected > 0) {
      return NextResponse.json({ success: true, message: "Variante criada com sucesso" }, { status: 201 })
    } else {
      return NextResponse.json({ error: "Falha ao criar variante" }, { status: 400 })
    }
  } catch (error) {
    console.error("[v0] Error creating variante:", error)
    return NextResponse.json({ error: "Erro ao criar variante", details: String(error) }, { status: 500 })
  }
}
