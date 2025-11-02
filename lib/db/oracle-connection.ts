import oracledb from 'oracledb'

process.env.TZ = 'UTC'

export interface QueryResult<T = any> {
  success: boolean
  data?: T[]
  error?: string
  rowsAffected?: number
}

class OracleDB {
  private static instance: OracleDB
  private pool: oracledb.Pool | null = null
  private initialized = false

  private constructor() {}

  static getInstance(): OracleDB {
    if (!OracleDB.instance) {
      OracleDB.instance = new OracleDB()
    }
    return OracleDB.instance
  }

  async initialize(): Promise<void> {
    if (this.initialized) return

    try {
      // ✅ CONFIGURAÇÕES DE TIMEOUT ADICIONADAS
      oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT
      oracledb.fetchAsString = [oracledb.CLOB]
      oracledb.maxRows = 1000
      oracledb.prefetchRows = 100

      // Tenta inicializar o client Oracle
      try {
        oracledb.initOracleClient({
          libDir: process.env.ORACLE_CLIENT_PATH
        })
      } catch (error) {
        console.log('⚠️ Oracle Client não encontrado, usando modo thin')
      }

      this.pool = await oracledb.createPool({
        user: process.env.ORACLE_USER,
        password: process.env.ORACLE_PASSWORD,
        connectString: process.env.ORACLE_CONNECTION_STRING,
        
        // ✅ CONFIGURAÇÕES DE POOL OTIMIZADAS
        poolMin: 1,
        poolMax: 5,
        poolIncrement: 1,
        poolTimeout: 60,
        
        // ✅ CONFIGURAÇÕES DE TIMEOUT
        queueTimeout: 30000,    // 30 segundos
        poolPingInterval: 60,
        
        // ✅ CONFIGURAÇÕES DE CONEXÃO
        connectTimeout: 15000,  // 15 segundos
        stmtCacheSize: 30
      })

      this.initialized = true
      console.log('✅ Oracle connection pool initialized')
    } catch (error) {
      console.error('❌ Error initializing Oracle pool:', error)
      throw error
    }
  }

  async executeQuery<T = any>(
    sql: string,
    params: any[] = [],
    options: oracledb.ExecuteOptions = {}
  ): Promise<T[]> {
    let connection
    try {
      if (!this.initialized) {
        await this.initialize()
      }

      connection = await this.pool!.getConnection()
      
      // ✅ CONFIGURAÇÃO DE TIMEOUT PARA A QUERY
      const result = await connection.execute(sql, params, {
        outFormat: oracledb.OUT_FORMAT_OBJECT,
        resultSet: false, // Não usar ResultSet para queries simples
        maxRows: 1000,
        fetchArraySize: 100,
        ...options
      })

      return (result.rows as T[]) || []
    } catch (error: any) {
      console.error('❌ Database error:', error)
      throw error
    } finally {
      if (connection) {
        try {
          await connection.close()
        } catch (error) {
          console.error('⚠️ Error closing connection:', error)
        }
      }
    }
  }

  // ... (mantenha executeUpdate e executeDelete iguais)
  async executeUpdate(sql: string, params: any[] = []): Promise<number> {
    let connection
    try {
      if (!this.initialized) {
        await this.initialize()
      }

      connection = await this.pool!.getConnection()
      const result = await connection.execute(sql, params, { 
        autoCommit: true 
      })
      return result.rowsAffected || 0
    } catch (error: any) {
      console.error('❌ Database error:', error)
      throw error
    } finally {
      if (connection) {
        try {
          await connection.close()
        } catch (error) {
          console.error('⚠️ Error closing connection:', error)
        }
      }
    }
  }

  async executeDelete(sql: string, params: any[] = []): Promise<number> {
    return this.executeUpdate(sql, params)
  }

  async close(): Promise<void> {
    if (this.pool) {
      try {
        await this.pool.close()
        this.pool = null
        this.initialized = false
        console.log('📴 Oracle connection pool closed')
      } catch (error) {
        console.error('❌ Error closing pool:', error)
      }
    }
  }
}

export const oracleDB = OracleDB.getInstance()
export const executeQuery = oracleDB.executeQuery.bind(oracleDB)
export const executeUpdate = oracleDB.executeUpdate.bind(oracleDB)
export const executeDelete = oracleDB.executeDelete.bind(oracleDB)