import React from 'react';
import { Post, Counselor } from '../types';
import Comment from './Comment';
import CommentForm from './CommentForm';

interface PostDetailProps {
  post: Post;
  currentCounselor: Counselor | null;
  onAddComment: (postId: string, content: string) => void;
  onBack: () => void;
}

const BackArrowIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
    </svg>
);


const PostDetail: React.FC<PostDetailProps> = ({ post, currentCounselor, onAddComment, onBack }) => {
  const formattedDate = new Date(post.createdAt).toLocaleString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg">
      <button onClick={onBack} className="flex items-center gap-2 mb-6 text-sm font-semibold text-primary hover:text-primary-dark transition-colors">
        <BackArrowIcon className="w-4 h-4" />
        목록으로 돌아가기
      </button>
      
      <div className="border-b pb-6 mb-6 border-slate-200">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900">{post.title}</h2>
        <div className="mt-3 text-sm text-slate-500">
          <span>{post.author.name}</span> · <span>{formattedDate}</span>
        </div>
        <p className="mt-6 text-slate-700 leading-relaxed whitespace-pre-wrap">{post.content}</p>
      </div>

      <div className="space-y-6">
        <h3 className="text-lg font-bold text-slate-800">답변</h3>
        {post.comments.length > 0 ? (
          post.comments.map(comment => <Comment key={comment.id} comment={comment} />)
        ) : (
          <p className="text-slate-500 text-center py-4">아직 답변이 없습니다.</p>
        )}
      </div>

      {currentCounselor && (
        <div className="mt-8 pt-8 border-t border-slate-200">
          <CommentForm postId={post.id} onAddComment={onAddComment} counselorName={currentCounselor.name} />
        </div>
      )}
    </div>
  );
};

export default PostDetail;