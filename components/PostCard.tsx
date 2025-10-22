import React from 'react';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
  onSelectPost: (post: Post) => void;
}

const ChatBubbleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193l-3.722.537a5.25 5.25 0 0 1-5.036-4.162l-.46-2.057a2.25 2.25 0 0 0-4.125 0l-.46 2.057a5.25 5.25 0 0 1-5.036 4.162l-3.722.537C3.347 16.995 2.5 16.136 2.5 15v-4.286c0-.97.616-1.813 1.5-2.097l6.5-2.062a3.375 3.375 0 0 1 3.296 0l6.5 2.062Z" />
    </svg>
);


const PostCard: React.FC<PostCardProps> = ({ post, onSelectPost }) => {
  const timeSince = (dateString: string) => {
    const date = new Date(dateString);
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + "년 전";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + "달 전";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + "일 전";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + "시간 전";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + "분 전";
    return "방금 전";
  };
  
  const humanCommentsCount = post.comments.filter(c => !c.isAI).length;

  return (
    <div
      onClick={() => onSelectPost(post)}
      className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer border border-slate-200"
    >
      <div className="flex justify-between items-start">
        <div>
            <h3 className="text-lg font-bold text-slate-800">{post.title}</h3>
            <p className="text-sm text-slate-500 mt-1">{post.author.name} · {timeSince(post.createdAt)}</p>
        </div>
        <div className="flex items-center gap-1 text-primary">
            <ChatBubbleIcon className="w-5 h-5" />
            <span className="font-semibold">{humanCommentsCount}</span>
        </div>
      </div>
      <p className="mt-4 text-slate-600 line-clamp-2">
        {post.content}
      </p>
    </div>
  );
};

export default PostCard;