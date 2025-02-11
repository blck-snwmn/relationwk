import { Relationship } from '@/types/member';
import { Handle, NodeProps, Position } from '@xyflow/react';

interface CenterNodeData {
    label: string;
    numConnections: number;
}

interface RelatedNodeData {
    label: string;
    relations: Relationship[];
    xPos: number;
    yPos: number;
}

export function CenterNode({ data }: { data: CenterNodeData }) {
    const handles = [];
    const radius = 50;

    for (let i = 0; i < data.numConnections; i++) {
        const angle = (i * 2 * Math.PI) / data.numConnections;
        // ハンドルの円周上の位置を計算
        const x = 50 + radius * Math.cos(angle);
        const y = 50 + radius * Math.sin(angle);

        // ハンドルの方向を決定
        // 円周上の位置から、どの方向（上下左右）に近いかを計算
        const normalizedX = Math.cos(angle);
        const normalizedY = Math.sin(angle);
        let position = Position.Bottom;

        if (Math.abs(normalizedX) > Math.abs(normalizedY)) {
            // x座標の絶対値が大きい場合は左右
            position = normalizedX > 0 ? Position.Right : Position.Left;
        } else {
            // y座標の絶対値が大きい場合は上下
            position = normalizedY > 0 ? Position.Bottom : Position.Top;
        }

        handles.push(
            <Handle
                key={i}
                id={`handle-${i}`}
                type="source"
                position={position}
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
        <div className="px-2 py-1 rounded-md bg-blue-800 border-2 border-indigo-800 min-w-[150px]">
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
        <div className="px-2 py-1 rounded-md bg-gray-700 border-2 border-gray-600 min-w-[150px]">
            <Handle
                type="target"
                position={handlePosition}
                style={{ background: '#555' }}
            />
            <div className="text-white font-bold">{data.label}</div>
            <div className="text-sm text-gray-400">
                {data.relations.map((rel, index) => (
                    <div key={index} className="mt-1">
                        <span>{rel.type}</span>
                        {rel.type === 'unit' && rel.metadata?.name && (
                            <span className="ml-2 text-gray-500">({rel.metadata.name})</span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}