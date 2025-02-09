import { Member, Relationship } from '@/types/member';
import members from '@/data/members.json';
import relationships from '@/data/relationships.json';
// Get all members
export function getAllMembers(): Member[] {
    return members.members;
}

// Get member by ID
export function getMemberById(id: string): Member | undefined {
    return members.members.find(member => member.id === id);
}

// Get all relationships of a member
export function getMemberRelationships(memberId: string): Relationship[] {
    return relationships.relationships.filter(rel =>
        rel.source === memberId || rel.target === memberId
    );
}

// Get relationships of a specific type
export function getMemberRelationshipsByType(memberId: string, type: Relationship['type']): Relationship[] {
    return relationships.relationships.filter(rel =>
        (rel.source === memberId || rel.target === memberId) && rel.type === type
    );
}
