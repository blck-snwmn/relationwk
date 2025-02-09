import ReactFlow, { Node, Edge } from 'reactflow';
import 'reactflow/dist/style.css';
import { Member, Relationship } from '@/types/member';
import { getMemberById, getMemberRelationships } from '@/lib/member';

interface RelationshipGraphProps {
    selectedMemberId: string | null;
}

export function RelationshipGraph({ selectedMemberId }: RelationshipGraphProps) {
    if (!selectedMemberId) return null;

    const relationships = getMemberRelationships(selectedMemberId);
    const centerMember = getMemberById(selectedMemberId);
    if (!centerMember) return null;

    const nodes: Node[] = [
        {
            id: centerMember.id,
            position: { x: 250, y: 250 },
            data: { label: centerMember.name },
            type: 'default',
        },
        ...relationships.map((rel) => {
            const isSource = rel.source === selectedMemberId;
            const targetId = isSource ? rel.target : rel.source;
            const member = getMemberById(targetId);
            if (!member) return null;

            // Calculate position (simple circular layout)
            const angle = (relationships.indexOf(rel) * 2 * Math.PI) / relationships.length;
            const radius = 200;
            const x = 250 + radius * Math.cos(angle);
            const y = 250 + radius * Math.sin(angle);

            return {
                id: member.id,
                position: { x, y },
                data: { label: member.name },
                type: 'default',
            };
        }).filter((node): node is Node => node !== null),
    ];

    const edges: Edge[] = relationships.map((rel) => ({
        id: `${rel.source}-${rel.target}`,
        source: rel.source,
        target: rel.target,
        label: rel.type,
        type: 'default',
    }));

    return (
        <div style={{ width: '100%', height: '600px' }}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                fitView
            />
        </div>
    );
}