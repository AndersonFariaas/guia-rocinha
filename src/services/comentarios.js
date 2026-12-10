import { supabase } from '@/lib/supabase'

const TABELA = 'comentarios'
const LIMITE_LISTA = 50

/** Só comentários aprovados chegam aqui: a política RLS do Supabase já filtra. */
export async function listarComentarios() {
  if (!supabase) throw new Error('Supabase não configurado')

  const { data, error } = await supabase
    .from(TABELA)
    .select('id, nome, nota, mensagem, criado_em')
    .eq('aprovado', true)
    .order('criado_em', { ascending: false })
    .limit(LIMITE_LISTA)

  if (error) throw error
  return data
}

/** Envia um comentário novo. Ele entra como pendente e só aparece depois da aprovação. */
export async function enviarComentario({ nome, nota, mensagem }) {
  if (!supabase) throw new Error('Supabase não configurado')

  const { error } = await supabase.from(TABELA).insert({ nome, nota, mensagem })
  if (error) throw error
}
