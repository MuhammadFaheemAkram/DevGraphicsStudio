import { FolderIcon, FolderOpenIcon } from '@heroicons/react/24/solid';
import type { FolderNode, FolderTreeLayoutData } from '../types/post';

interface FolderTreeProps {
  nodes: FolderNode[];
  compact?: boolean;
}

export function FolderTree({ nodes, compact = false }: FolderTreeProps) {
  return (
    <ul className={`folder-tree ${compact ? 'folder-tree-compact' : ''}`}>
      {nodes.map((node) => (
        <FolderTreeNode
          key={node.name}
          node={node}
          compact={compact}
        />
      ))}
    </ul>
  );
}

function FolderTreeNode({
  node,
  compact = false,
}: {
  node: FolderNode;
  compact?: boolean;
}) {
  const hasChildren = Boolean(node.children?.length);
  const Icon = node.collapsed || !hasChildren ? FolderIcon : FolderOpenIcon;

  return (
    <li className="folder-tree-node">
      <div className={`folder-tree-item ${node.highlighted ? 'folder-tree-item-highlighted' : ''}`}>
        <Icon className="folder-tree-icon" aria-hidden="true" />
        <span className="folder-tree-name">{node.name}</span>
        {node.note ? <span className="folder-tree-note">{node.note}</span> : null}
      </div>
      {!node.collapsed && hasChildren ? (
        <FolderTree nodes={node.children ?? []} compact={compact} />
      ) : null}
    </li>
  );
}

interface FolderTreeLayoutProps {
  data: FolderTreeLayoutData;
}

export function FolderTreeLayout({ data }: FolderTreeLayoutProps) {
  return <FolderTree nodes={data.roots} />;
}
