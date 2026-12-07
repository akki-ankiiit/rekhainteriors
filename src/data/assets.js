import index from './assetIndex.json'

/**
 * Resolve an original asset filename (as it appears in the source site's URLs)
 * to the stored file in public/assets/. The research manifest de-duplicates
 * byte-identical files, so several original names can map to one stored file.
 * Index: tools/build_asset_index.py <- research/assets.json.
 */
export const asset = (name) => {
  if (!name) return undefined
  if (name.startsWith('/') || name.startsWith('http')) return name
  return `/assets/${encodeURI(index[name] ?? name)}`
}

export const hasAsset = (name) => Object.prototype.hasOwnProperty.call(index, name)
