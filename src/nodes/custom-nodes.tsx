import { Handle, NodeProps, Position } from '@xyflow/react';

interface CenterNodeData {
    label: string;
    numConnections: number;
}

interface RelatedNodeData {
    label: string;
    relationTypes: string[];
    xPos: number;
    yPos: number;
}

export function CenterNode({ data }: { data: CenterNodeData }) {
    const handles = [];
    for (let i = 0; i < data.numConnections; i++) {
        const angle = (i * 2 * Math.PI) / data.numConnections;
        const radius = 50;
        const x = 50 + radius * Math.cos(angle);
        const y = 50 + radius * Math.sin(angle);
        handles.push(
            <Handle
                key={i}
                id={`handle-${i}`}
                type="source"
                position={Position.Top}
                style={{
                    position: 'absolute',
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: 'translate(-50%, -50%)',
                    background: '#555',
                }}
            />
        );
    }

    return (
        <div className="px-4 py-2 shadow-md rounded-md bg-indigo-600 border-2 border-indigo-800 min-w-[100px] min-h-[100px] flex items-center justify-center relative">
            {handles}
            <div className="text-white font-bold">{data.label}</div>
        </div>
    );
}

export function RelatedNode({ data }: { data: RelatedNodeData }) {
    const centerX = 250;
    const centerY = 250;
    const dx = data.xPos - centerX;
    const dy = data.yPos - centerY;
    
    let handlePosition = Position.Bottom;
    if (Math.abs(dx) > Math.abs(dy)) {
        handlePosition = dx > 0 ? Position.Left : Position.Right;
    } else {
        handlePosition = dy > 0 ? Position.Top : Position.Bottom;
    }

    return (
        <div className="px-4 py-2 shadow-md rounded-md bg-gray-700 border-2 border-gray-600 min-w-[150px]">
            <Handle
                type="target"
                position={handlePosition}
                style={{ background: '#555' }}
            />
            <div className="text-white font-bold">{data.label}</div>
        </div>
    );
}