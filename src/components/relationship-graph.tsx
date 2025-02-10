import  {ReactFlow, Node, Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Member, Relationship } from '@/types/member';
import { getMemberById, getMemberRelationships } from '@/lib/member';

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
    const relatedNodes: Node[] = [];
    const groupsArr = Array.from(relationshipGroups.entries());
    groupsArr.forEach(([otherId, { member, relations }], index, arr) => {
        // 中心ノードの接続handleは1対1なのでhandleを1件ずつ用意
        centerHandles.set(otherId, handleCounter++);
        // 円形レイアウト
        const angle = (index * 2 * Math.PI) / arr.length;
        const radius = 200;
        const x = 250 + radius * Math.cos(angle);
        const y = 250 + radius * Math.sin(angle);
        relatedNodes.push({
            id: member.id,
            position: { x, y },
            data: { 
                label: member.name,
                // 複数関係性の場合、すべてのtypeを表示
                relationTypes: relations.map(r => r.type),
            },
            type: 'relatedNode',
        });
    });

    const nodes: Node[] = [
        {
            id: centerMember.id,
            position: { x: 250, y: 250 },
            data: { 
                label: centerMember.name,
                numConnections: groupsArr.length,
            },
            type: 'centerNode',
        },
        ...relatedNodes,
    ];

    // エッジの作成
    const edges: Edge[] = [];
    relationshipGroups.forEach(({ member, relations }, otherId) => {
        const centerHandle = `handle-${centerHandles.get(otherId)}`;
        relations.forEach((rel, i) => {
            // 関連ノード側のエッジ接続点は、複数エッジの場合オフセットを付与
            const targetHandle = relations.length > 1 ? `target-${member.id}-${i}` : `target-${member.id}`;
            edges.push({
                id: `${rel.source}-${rel.target}-${i}`,
                source: selectedMemberId,
                target: member.id,
                sourceHandle: centerHandle,
                targetHandle,
                label: rel.type,
                type: 'default',
            });
        });
    });

    return (
        <div style={{ width: '100%', height: '600px' }}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                colorMode='dark'
                fitView
            />
        </div>
    );
}