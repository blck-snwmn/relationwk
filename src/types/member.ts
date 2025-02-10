export interface Member {
    id: string;
    name: string;
}

export const RELATION_TYPES = ['collab', 'unit', 'generation', 'oshi'] as const;

export type RelationType = typeof RELATION_TYPES[number];

export interface Relationship {
    source: string; // member id
    target: string; // member id
    type: RelationType;
    // Additional information (e.g., collaboration stream URL, unit name, etc.)
    metadata?: {
        name?: string;
        url?: string;
        description?: string;
    };
}