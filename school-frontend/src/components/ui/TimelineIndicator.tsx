import React from 'react'

export default function TimelineIndicator({ index, total }: { index: number, total: number }) {
  const isFirst = index === 0
  const isLast = index === total - 1
  return (
    <div className="timeline">
      <div className={`line ${isFirst ? 'start' : ''} ${isLast ? 'end' : ''}`} />
      <div className="dot" />
    </div>
  )
}
