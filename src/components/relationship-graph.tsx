import { ReactFlow, Node, Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Member, Relationship } from '@/types/member';
import { getMemberById, getMemberRelationships } from '@/lib/member';
import { CenterNode, RelatedNode } from '@/nodes/custom-nodes';

const nodeTypes = {
    centerNode: CenterNode,
    relatedNode: RelatedNode,
} as const;

export function RelationshipGraph({ selectedMemberId }: { selectedMemberId: string | null }) {
    if (!selectedMemberId) return null;

    const relationships = getMemberRelationships(selectedMemberId);
    const centerMember = getMemberById(selectedMemberId);
    if (!centerMember) return null;

    // 関連性を関連メンバー毎にグループ化
    const relationshipGroups = new Map<string, { member: Member; relations: Relationship[] }>();
    relationships.forEach(rel => {
        const isSource = rel.source === selectedMemberId;
        const otherId = isSource ? rel.target : rel.source;
        const member = getMemberById(otherId);
        if (!member) return;
        if (!relationshipGroups.has(otherId)) {
            relationshipGroups.set(otherId, { member, relations: [rel] });
        } else {
            relationshipGroups.get(otherId)!.relations.push(rel);
        }
    });

    // 中心ノードと関連ノードの生成
    let handleCounter = 0;
    const centerHandles = new Map<string, number>();
    const nodes: Node[] = [];
    const groupsArr = Array.from(relationshipGroups.entries());
    
    // 中心ノードの追加
    nodes.push({
        id: centerMember.id,
        position: { x: 250, y: 250 },
        data: { 
            label: centerMember.name,
            numConnections: groupsArr.length,
        },
        type: 'centerNode',
    });

    // 関連ノードの追加
    groupsArr.forEach(([otherId, { member, relations }], index) => {
        centerHandles.set(otherId, handleCounter++);
        const angle = (index * 2 * Math.PI) / groupsArr.length;
        const radius = 200;
        const x = 250 + radius * Math.cos(angle);
        const y = 250 + radius * Math.sin(angle);
        
        nodes.push({
            id: member.id,
            position: { x, y },
            data: { 
                label: member.name,
                relationTypes: relations.map(r => r.type),
                xPos: x,
                yPos: y,
            },
            type: 'relatedNode',
        });
    });

    // エッジの作成
    const edges: Edge[] = [];
    relationshipGroups.forEach(({ member, relations }, otherId) => {
        const handleId = centerHandles.get(otherId);
        if (handleId === undefined) return;
        
        relations.forEach((rel, i) => {
            edges.push({
                id: `${rel.source}-${rel.target}-${i}`,
                source: selectedMemberId,
                target: member.id,
                sourceHandle: `handle-${handleId}`,
                label: rel.type,
                type: 'smoothstep',
            });
        });
    });

    return (
        <div style={{ width: '100%', height: '600px' }}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                nodeTypes={nodeTypes}
                colorMode='dark'
                fitView
            />
        </div>
    );
}