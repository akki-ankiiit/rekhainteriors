import React from 'react'

export default function FloatingTips() {
  return (
    <div className="floating-tips">
      <div className="floating-tips_list">
        <div className="floating-tip" floating-tip="view-project">
          <div className="btn-circle">
            <div className="btn-circle_label">
              <div className="l1 text-dark">
                View project
              </div>
            </div>
          </div>
        </div>
        <div className="floating-tip" floating-tip="prev">
          <div className="btn-circle">
            <div className="btn-circle_label">
              <div className="l1 text-dark">
                Prev
              </div>
            </div>
          </div>
        </div>
        <div className="floating-tip" floating-tip="next">
          <div className="btn-circle">
            <div className="btn-circle_label">
              <div className="l1 text-dark">
                Next
              </div>
            </div>
          </div>
        </div>
        <div className="floating-tip" floating-tip="gallery">
          <div className="btn-circle">
            <div className="btn-circle_label">
              <div className="l1 text-dark">
                View gallery
              </div>
            </div>
          </div>
        </div>
        <div className="floating-tip" floating-tip="zoom">
          <div className="btn-circle">
            <div className="btn-circle_label">
              <div className="l1 text-dark">
                Zoom in
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
