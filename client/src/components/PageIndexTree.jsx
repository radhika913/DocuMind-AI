import { useState } from 'react'
import { formatPageRange } from '../data/sampleDocuments'

function TreeNode({ node, depth = 0, selectedId, onSelect }) {
  const hasChildren = node.children && node.children.length > 0
  const [expanded, setExpanded] = useState(depth < 2)
  const isSelected = selectedId === node.id

  const handleClick = () => {
    onSelect(node)
    if (hasChildren) setExpanded((e) => !e)
  }

  return (
    <div className="tree-node">
      <button
        type="button"
        className={`tree-node__row ${isSelected ? 'tree-node__row--selected' : ''}`}
        style={{ paddingLeft: `${depth + 0.5}rem` }}
        onClick={handleClick}
      >
        {hasChildren && (
          <span className={`tree-node__chevron ${expanded ? 'tree-node__chevron--open' : ''}`}>
            ▶
          </span>
        )}
        {!hasChildren && <span className="tree-node__dot">•</span>}
        <span className="tree-node__title">{node.title}</span>
        <span className="tree-node__pages">
          {formatPageRange(node.pageStart, node.pageEnd)}
        </span>
      </button>

      {hasChildren && expanded && (
        <div className="tree-node__children">
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              depth={depth + 1}
              selectedId={selectedId}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function PageIndexTree({ structure, selectedId, onSelect }) {
  return (
    <div className="pageindex-tree">
      <h3 className="pageindex-tree__title">PageIndex Explorer</h3>
      <p className="pageindex-tree__hint">Hierarchical document structure</p>
      <div className="pageindex-tree__content">
        {structure.map((chapter) => (
          <TreeNode
            key={chapter.id}
            node={chapter}
            selectedId={selectedId}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  )
}

export default PageIndexTree
