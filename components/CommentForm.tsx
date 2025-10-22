import React, { useState } from 'react';

interface CommentFormProps {
  postId: string;
  onAddComment: (postId: string, content: string) => void;
  counselorName: string;
}

const CommentForm: React.FC<CommentFormProps> = ({ postId, onAddComment, counselorName }) => {
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onAddComment(postId, content);
      setContent('');
    }
  };

  return (
    <div>
      <h3 className="text-lg font-bold mb-3 text-slate-700">{counselorName} 상담사로 답변 작성하기</h3>
      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          rows={5}
          className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-secondary focus:border-secondary"
          placeholder="따뜻한 위로와 전문적인 조언으로 마음에 힘이 되어주세요."
          required
        />
        <div className="flex justify-end mt-4">
          <button
            type="submit"
            className="px-6 py-2 text-sm font-semibold text-white bg-secondary rounded-md hover:bg-secondary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-light focus:ring-offset-2"
          >
            답변 등록
          </button>
        </div>
      </form>
    </div>
  );
};

export default CommentForm;
