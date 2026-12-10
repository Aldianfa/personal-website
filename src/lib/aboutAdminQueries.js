import { supabase } from '../supabaseClient'
import { formatSupabaseError } from './adminQueries'

export const ABOUT_TABLES = {
  experiences: 'about_experiences',
  education: 'about_education',
  organizations: 'about_organizations',
  awards: 'about_awards',
  techStack: 'about_tech_stack',
}

export function cleanStringList(input) {
  if (Array.isArray(input)) {
    return input.map((v) => String(v || '').trim()).filter(Boolean)
  }
  return String(input || '')
    .split('\n')
    .map((v) => v.trim())
    .filter(Boolean)
}

export function cleanCommaList(input) {
  if (Array.isArray(input)) {
    return input.map((v) => String(v || '').trim()).filter(Boolean)
  }
  return String(input || '')
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean)
}

export function pruneTranslations(rawTranslations, textKeys = [], listKeys = []) {
  if (!rawTranslations || typeof rawTranslations !== 'object') return {}
  const result = {}

  for (const [langCode, values] of Object.entries(rawTranslations)) {
    if (!values || typeof values !== 'object') continue
    const cleaned = {}
    for (const key of textKeys) {
      const text = String(values[key] || '').trim()
      if (text) cleaned[key] = text
    }
    for (const key of listKeys) {
      const list = cleanStringList(values[key])
      if (list.length > 0) cleaned[key] = list
    }
    if (Object.keys(cleaned).length > 0) {
      result[langCode] = cleaned
    }
  }

  return result
}

export async function getAdminAboutItems(table) {
  const { data, error } = await supabase
    .from(table)
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })

  if (error) {
    if (error.code === '42P01' || error.message?.toLowerCase().includes('does not exist')) {
      const setupHint =
        table === ABOUT_TABLES.organizations
          ? 'docs/sql/about-organizations-setup.sql'
          : 'docs/sql/about-cms-setup.sql'
      throw new Error(
          `Table "${table}" not found. Run ${setupHint} in the Supabase SQL Editor first.`
      )
    }
    throw new Error(formatSupabaseError(error, `Failed to load ${table}.`))
  }
  return data || []
}

export async function createAdminAboutItem(table, payload) {
  const { data, error } = await supabase
    .from(table)
    .insert(payload)
    .select('*')
    .single()

  if (error) {
    throw new Error(formatSupabaseError(error, 'Failed to create item.'))
  }
  return data
}

export async function updateAdminAboutItem(table, id, payload) {
  const { data, error } = await supabase
    .from(table)
    .update(payload)
    .eq('id', id)
    .select('*')
    .single()

  if (error) {
    throw new Error(formatSupabaseError(error, 'Failed to update item.'))
  }
  return data
}

export async function patchAdminAboutItem(table, id, partial) {
  const { data, error } = await supabase
    .from(table)
    .update(partial)
    .eq('id', id)
    .select('*')
    .single()

  if (error) {
    throw new Error(formatSupabaseError(error, 'Failed to update item.'))
  }
  return data
}

export async function reorderAdminAboutItems(table, orderedItems) {
  const updates = orderedItems
    .map((item, index) => ({ id: item.id, nextOrder: index, prevOrder: item.sort_order }))
    .filter((row) => row.nextOrder !== row.prevOrder)

  for (const row of updates) {
    const { error } = await supabase
      .from(table)
      .update({ sort_order: row.nextOrder })
      .eq('id', row.id)
    if (error) {
      throw new Error(formatSupabaseError(error, 'Failed to save order.'))
    }
  }
}

export async function deleteAdminAboutItem(table, id) {
  const { error } = await supabase.from(table).delete().eq('id', id)
  if (error) {
    throw new Error(formatSupabaseError(error, 'Failed to delete item.'))
  }
}
