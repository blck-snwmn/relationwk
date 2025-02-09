export interface Member {
    id: string;
    name: string;
}

export type RelationType = 'collab' | 'unit' | 'generation' | 'oshi';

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