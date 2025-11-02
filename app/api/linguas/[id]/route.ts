import { type NextRequest, NextResponse } from "next/server"
import { executeQuery, executeUpdate, executeDelete } from "@/lib/db/oracle-connection"
import type { LinguaNacional } from "@/lib/db/types"

// GET - Buscar língua por ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sql = `
      SELECT
        ID_LINGUA, NOME_OFICIAL, REGIAO_ORIGEM, NUMERO_FALANTES,
        STATUS_VITALIDADE, SIS_ESCR_DESN, MORFOLOGIA, SINTAXE,
        CLASS_LING, CORPO_LEXICAL, FONOLOGIA
      FROM LINGUA_NACIONAL
      WHERE ID_LINGUA = :id
    `

    const linguas = await executeQuery<LinguaNacional>(sql, [params.id])

    if (linguas.length === 0) {
      return NextResponse.json({ error: "Língua não encontrada" }, { status: 404 })
    }

    return NextResponse.json(linguas[0])
  } catch (error) {
    console.error("[v0] Error fetching lingua:", error)
    return NextResponse.json({ 
      error: "Erro ao buscar língua",
      details: String(error) 
    }, { status: 500 })
  }
}

// PUT - Atualizar língua
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()

    const sql = `
      UPDATE LINGUA_NACIONAL SET
        NOME_OFICIAL = :nome,
        REGIAO_ORIGEM = :regiao,
        NUMERO_FALANTES = :falantes,
        STATUS_VITALIDADE = :status,
        SIS_ESCR_DESN = :escrita,
        MORFOLOGIA = :morfologia,
        SINTAXE = :sintaxe,
        CLASS_LING = :classificacao,
        CORPO_LEXICAL = :lexical,
        FONOLOGIA = :fonologia
      WHERE ID_LINGUA = :id
    `

    const updateParams = [
      body.nome_oficial,
      body.regiao_origem,
      body.numero_falantes,
      body.status_vitalidade,
      body.sis_escr_desn || null,
      body.morfologia || null,
      body.sintaxe || null,
      body.class_ling || null,
      body.corpo_lexical || null,
      body.fonologia || null,
      params.id,
    ]

    const rowsAffected = await executeUpdate(sql, updateParams)

    if (rowsAffected > 0) {
      return NextResponse.json({ 
        success: true, 
        message: "Língua atualizada com sucesso" 
      })
    } else {
      return NextResponse.json({ 
        error: "Língua não encontrada" 
      }, { status: 404 })
    }
  } catch (error) {
    console.error("[v0] Error updating lingua:", error)
    return NextResponse.json({ 
      error: "Erro ao atualizar língua",
      details: String(error) 
    }, { status: 500 })
  }
}

// DELETE - Eliminar língua
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sql = `DELETE FROM LINGUA_NACIONAL WHERE ID_LINGUA = :id`

    const rowsAffected = await executeDelete(sql, [params.id])

    if (rowsAffected > 0) {
      return NextResponse.json({ 
        success: true, 
        message: "Língua eliminada com sucesso" 
      })
    } else {
      return NextResponse.json({ 
        error: "Língua não encontrada" 
      }, { status: 404 })
    }
  } catch (error) {
    console.error("[v0] Error deleting lingua:", error)
    return NextResponse.json({ 
      error: "Erro ao eliminar língua",
      details: String(error) 
    }, { status: 500 })
  }
}