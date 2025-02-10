'use client';

import { useState } from 'react';
import Image from "next/image";
import { MemberSelect } from "@/components/member-select";
import { RelationshipGraph } from "@/components/relationship-graph";
import { getAllMembers } from "@/lib/member";

export default function Home() {
  const members = getAllMembers();
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);

  return (
    <div className="">
      <main className="p-10">
        <div className="">
          <h1 className="text-4xl font-bold mb-8">メンバー関係性マップ</h1>
          <div className="mb-8">
            <MemberSelect 
              members={members} 
              selectedMemberId={selectedMemberId} 
              onSelect={setSelectedMemberId} 
            />
          </div>
          <div className="border rounded-lg p-4">
            <RelationshipGraph selectedMemberId={selectedMemberId} />
          </div>
        </div>
      </main>
      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center">
      </footer>
    </div>
  );
}
