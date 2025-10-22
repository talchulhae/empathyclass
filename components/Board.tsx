import React from 'react';
import { Post, User } from '../types';
import PostCard from './PostCard';
import PostForm from './PostForm';

interface BoardProps {
  posts: Post[];
  onSelectPost: (post: Post) => void;
  currentUser: User | null;
  onAddPost: (title: string, content: string) => void;
  onLogin: () => void;
}

const GoogleIcon: React.FC = () => (
    <svg className="w-5 h-5 mr-2" viewBox="0 0 48 48">
        <path fill="#4285F4" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"></path>
        <path fill="#34A853" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"></path>
        <path fill="#FBBC05" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"></path>
        <path fill="#EA4335" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.021 35.816 44 30.138 44 24c0-1.341-.138-2.65-.389-3.917z"></path>
    </svg>
);


const GoogleLoginPrompt: React.FC<{ onLogin: () => void }> = ({ onLogin }) => (
    <div className="mb-8 p-6 bg-white rounded-lg shadow-lg border border-indigo-100 flex flex-col items-center">
        <h2 className="text-xl font-bold text-slate-800">고민을 나누고 싶으신가요?</h2>
        <p className="text-slate-500 mt-2 mb-4">로그인하고 당신의 이야기를 들려주세요.</p>
        <button
            onClick={onLogin}
            className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors"
        >
            <GoogleIcon />
            Google 계정으로 계속하기
        </button>
    </div>
);


const Board: React.FC<BoardProps> = ({ posts, onSelectPost, currentUser, onAddPost, onLogin }) => {
  return (
    <div>
        {currentUser ? (
            <PostForm onAddPost={onAddPost} />
        ) : (
            <GoogleLoginPrompt onLogin={onLogin} />
        )}

      <h2 className="text-2xl font-bold mb-4 text-slate-700">마음나눔 게시판</h2>
      <div className="space-y-4">
        {posts.length > 0 ? (
          posts.map(post => (
            <PostCard key={post.id} post={post} onSelectPost={onSelectPost} />
          ))
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-slate-500">아직 등록된 고민이 없어요.</p>
            <p className="text-slate-500 mt-2">첫 번째로 당신의 이야기를 들려주세요.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Board;