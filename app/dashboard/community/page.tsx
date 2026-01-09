"use client";

import { Users, MessageSquare, Vote } from "lucide-react";
import GlowCard from "@/components/shared/GlowCard";

const communities = [
  {
    id: "1",
    name: "CardsPlay",
    members: 1234,
    discussions: 45,
    activeVotes: 3,
  },
  {
    id: "2",
    name: "ChatAI",
    members: 856,
    discussions: 32,
    activeVotes: 1,
  },
  {
    id: "3",
    name: "CryptoFund",
    members: 2100,
    discussions: 78,
    activeVotes: 5,
  },
];

const recentDiscussions = [
  {
    id: "1",
    community: "CardsPlay",
    title: "Should we add multiplayer mode?",
    author: "alice.eth",
    replies: 12,
    time: "2 hours ago",
  },
  {
    id: "2",
    community: "ChatAI",
    title: "Feature request: Voice chat",
    author: "bob.eth",
    replies: 8,
    time: "5 hours ago",
  },
];

const activeVotes = [
  {
    id: "1",
    community: "CardsPlay",
    title: "Proposal: Add tournament mode",
    votes: { yes: 234, no: 45 },
    endsIn: "2 days",
  },
  {
    id: "2",
    community: "CryptoFund",
    title: "Proposal: Increase treasury allocation",
    votes: { yes: 156, no: 89 },
    endsIn: "5 days",
  },
];

export default function CommunityPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-[var(--text-white)] mb-2">
        Community
      </h1>
      <p className="text-[var(--text-gray)] mb-8">
        Connect with supporters and participate in decisions
      </p>

      {/* Communities Grid */}
      <div className="mb-10">
        <h2 className="text-xl font-semibold text-[var(--text-white)] mb-4">
          Your Communities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {communities.map((community) => (
            <GlowCard key={community.id} className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-[var(--text-white)] mb-2">
                    {community.name}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-[var(--text-gray)]">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{community.members.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-4 h-4" />
                      <span>{community.discussions}</span>
                    </div>
                  </div>
                </div>
              </div>
              <button className="w-full py-2 rounded-lg border border-[var(--border)] text-sm text-[var(--text-white)] hover:border-[var(--border-hover)] transition-colors">
                View Community
              </button>
            </GlowCard>
          ))}
        </div>
      </div>

      {/* Recent Discussions */}
      <div className="mb-10">
        <h2 className="text-xl font-semibold text-[var(--text-white)] mb-4">
          Recent Discussions
        </h2>
        <div className="space-y-3">
          {recentDiscussions.map((discussion) => (
            <GlowCard key={discussion.id} className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-[var(--text-muted)]">
                      {discussion.community}
                    </span>
                  </div>
                  <h3 className="text-base font-medium text-[var(--text-white)] mb-1">
                    {discussion.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-[var(--text-gray)]">
                    <span>by {discussion.author}</span>
                    <span>{discussion.replies} replies</span>
                    <span>{discussion.time}</span>
                  </div>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>

      {/* Active Votes */}
      <div>
        <h2 className="text-xl font-semibold text-[var(--text-white)] mb-4">
          Active Votes
        </h2>
        <div className="space-y-3">
          {activeVotes.map((vote) => {
            const totalVotes = vote.votes.yes + vote.votes.no;
            const yesPercent = (vote.votes.yes / totalVotes) * 100;

            return (
              <GlowCard key={vote.id} className="p-5">
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-[var(--text-muted)]">
                      {vote.community}
                    </span>
                    <Vote className="w-4 h-4 text-[var(--text-muted)]" />
                  </div>
                  <h3 className="text-base font-medium text-[var(--text-white)] mb-3">
                    {vote.title}
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[var(--text-gray)]">Yes</span>
                      <span className="text-[var(--text-white)] font-medium">
                        {vote.votes.yes} ({yesPercent.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[var(--bg-card-hover)] overflow-hidden">
                      <div
                        className="h-full bg-[var(--green)] transition-all duration-300"
                        style={{ width: `${yesPercent}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[var(--text-gray)]">No</span>
                      <span className="text-[var(--text-white)] font-medium">
                        {vote.votes.no} ({(100 - yesPercent).toFixed(1)}%)
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
                  <span className="text-xs text-[var(--text-muted)]">
                    Ends in {vote.endsIn}
                  </span>
                  <button className="px-4 py-1.5 rounded-lg bg-[var(--primary)] text-sm text-[var(--text-white)] hover:bg-[var(--primary-light)] transition-colors">
                    Vote
                  </button>
                </div>
              </GlowCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}
