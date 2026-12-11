import { useEffect, useState, useCallback } from 'react'

const EMPTY = { settings: {}, services: [], photos: [] }

/**
 * Busca o conteúdo público (settings, services, photos) em /api/public — o mesmo
 * endpoint que o painel admin alimenta. Não altera nada no back-end.
 */
export function useSite() {
  const [data, setData] = useState(EMPTY)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'

  useEffect(() => {
    let active = true

    fetch('/api/public')
      .then(r => {
        if (!r.ok) throw new Error('offline')
        return r.json()
      })
      .then(json => {
        if (!active) return
        setData(json)
        setStatus('ready')
      })
      .catch(() => {
        if (active) setStatus('error')
      })

    return () => {
      active = false
    }
  }, [])

  return { ...data, status }
}

/**
 * Envia um pedido de orçamento para /api/quote. Lança um Error com a mensagem
 * vinda da API em caso de falha (campo obrigatório, serviço indisponível, etc).
 */
export async function submitQuote(payload) {
  const response = await fetch('/api/quote', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })

  const result = await response.json()

  if (!response.ok) throw new Error(result.error || 'Não foi possível enviar. Tente novamente.')

  return result
}
