import members from "@/data/members.json";
import relationships from "@/data/relationships.json";
import {
	type Member,
	RELATION_TYPES,
	type RelationType,
	type Relationship,
} from "@/types/member";
// Get all members
export function getAllMembers(): Member[] {
	return members.members;
}

// Get member by ID
export function getMemberById(id: string): Member | undefined {
	return members.members.find((member) => member.id === id);
}

function isRelationType(type: string): type is RelationType {
	return (RELATION_TYPES as readonly string[]).includes(type);
}

// Get all relationships of a member
export function getMemberRelationships(memberId: string): Relationship[] {
	return relationships.relationships
		.filter((rel) => rel.source === memberId || rel.target === memberId)
		.filter((rel) => isRelationType(rel.type)) as Relationship[];
}

// Get relationships of a specific type
export function getMemberRelationshipsByType(
	memberId: string,
	type: Relationship["type"],
): Relationship[] {
	return relationships.relationships
		.filter(
			(rel) =>
				(rel.source === memberId || rel.target === memberId) &&
				rel.type === type,
		)
		.filter((rel) => isRelationType(rel.type)) as Relationship[];
}
