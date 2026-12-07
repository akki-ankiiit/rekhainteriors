import React from 'react'

// Empty CMS collections the original renders on pages without tip content (The Den).
export default function EmptyTips() {
  return (
    <>
      <div className="floating-tips w-dyn-list"><div className="cms_empty-none w-dyn-empty" /></div>
      <div className="floating-tips w-dyn-list"><div className="cms_empty-none w-dyn-empty" /></div>
      <div className="modal show w-dyn-list"><div className="cms_empty-none w-dyn-empty" /></div>
      <div className="modal show w-dyn-list"><div className="cms_empty-none w-dyn-empty" /></div>
    </>
  )
}
