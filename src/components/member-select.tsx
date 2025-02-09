import { Member } from "@/types/member";

interface MemberSelectProps {
    members: Member[];
    selectedMemberId: string | null;
    onSelect: (memberId: string) => void;
}

export function MemberSelect({ members, selectedMemberId, onSelect }: MemberSelectProps) {
    return (
        <div className="w-full max-w-xs">
            <select
                value={selectedMemberId || ""}
                onChange={(e) => onSelect(e.target.value)}
                className="w-full p-2 border rounded-md bg-background"
            >
                <option value="">メンバーを選択</option>
                {members.map((member) => (
                    <option key={member.id} value={member.id}>
                        {member.name}
                    </option>
                ))}
            </select>
        </div>
    );
}