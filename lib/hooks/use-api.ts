import useSWR from "swr"

const fetcher = async (url: string) => {
  const res = await fetch(url)

  // Handle 204 No Content
  if (res.status === 204) {
    return []
  }

  // Handle errors
  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: "Erro ao buscar dados" }))
    throw new Error(error.error || "Erro ao buscar dados")
  }

  return res.json()
}

export function useLinguas(searchTerm: string = '') {
  const { data, error, isLoading } = useSWR(
    `/api/linguas${searchTerm ? `?search=${searchTerm}` : ''}`,
    fetcher
  )

  return {
    linguas: data || [],
    isLoading,
    isError: error
  }
}

export function useLingua(id: string) {
  const { data, error, isLoading, mutate } = useSWR(id ? `/api/linguas/${id}` : null, fetcher)

  return {
    lingua: data,
    isLoading,
    isError: error,
    mutate,
  }
}

export function useComunidades(search?: string) {
  const url = search ? `/api/comunidades?search=${encodeURIComponent(search)}` : "/api/comunidades"
  const { data, error, isLoading, mutate } = useSWR(url, fetcher)

  return {
    comunidades: data || [],
    isLoading,
    isError: error,
    mutate,
  }
}

export function useRecursos(search?: string, tipo?: string) {
  let url = "/api/recursos"
  const params = new URLSearchParams()

  if (search) params.append("search", search)
  if (tipo) params.append("tipo", tipo)

  if (params.toString()) {
    url += `?${params.toString()}`
  }

  const { data, error, isLoading, mutate } = useSWR(url, fetcher)

  return {
    recursos: data || [],
    isLoading,
    isError: error,
    mutate,
  }
}

export function useProjetos(search?: string) {
  const url = search ? `/api/projetos?search=${encodeURIComponent(search)}` : "/api/projetos"
  const { data, error, isLoading, mutate } = useSWR(url, fetcher)

  return {
    projetos: data || [],
    isLoading,
    isError: error,
    mutate,
  }
}

export function useContribuicoes(status?: string) {
  const url = status ? `/api/contribuicoes?status=${status}` : "/api/contribuicoes"
  const { data, error, isLoading, mutate } = useSWR(url, fetcher)

  return {
    contribuicoes: data || [],
    isLoading,
    isError: error,
    mutate,
  }
}

export function useVariantes(linguaId?: string) {
  const url = linguaId ? `/api/variantes?lingua_id=${linguaId}` : "/api/variantes"
  const { data, error, isLoading, mutate } = useSWR(url, fetcher)

  return {
    variantes: data || [],
    isLoading,
    isError: error,
    mutate,
  }
}

export function useEstatisticas() {
  const { data, error, isLoading, mutate } = useSWR("/api/estatisticas", fetcher)

  return {
    estatisticas: data,
    isLoading,
    isError: error,
    mutate,
  }
}

// Helper functions for mutations
export async function createLingua(data: any) {
  const res = await fetch("/api/linguas", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.error || "Erro ao criar língua")
  }

  return res.json()
}

export async function updateLingua(id: string, data: any) {
  const res = await fetch(`/api/linguas/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.error || "Erro ao atualizar língua")
  }

  return res.json()
}

export async function deleteLingua(id: string) {
  const res = await fetch(`/api/linguas/${id}`, {
    method: "DELETE",
  })

  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.error || "Erro ao eliminar língua")
  }

  return res.json()
}

export async function createContribuicao(data: any) {
  const res = await fetch("/api/contribuicoes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.error || "Erro ao criar contribuição")
  }

  return res.json()
}
