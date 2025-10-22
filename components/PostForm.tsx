
import React, { useState } from 'react';

interface PostFormProps {
  onAddPost: (title: string, content: string) => void;
}

const PostForm: React.FC<PostFormProps> = ({ onAddPost }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && content.trim()) {
      onAddPost(title, content);
      setTitle('');
      setContent('');
      setIsExpanded(false);
    }
  };

  if (!isExpanded) {
    return (
      <div className="mb-8">
        <button
          onClick={() => setIsExpanded(true)}
          className="w-full text-left p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-all text-slate-500 border border-slate-200"
        >
          어떤 고민이 있으신가요? 여기에 당신의 이야기를 들려주세요...
        </button>
      </div>
    );
  }

  return (
    <div className="mb-8 p-6 bg-white rounded-lg shadow-lg border border-slate-200">
      <h2 className="text-xl font-bold mb-4 text-slate-700">고민 나누기</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="title" className="block text-sm font-medium text-slate-600 mb-1">
            제목
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
            placeholder="고민을 한 문장으로 요약해주세요."
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="content" className="block text-sm font-medium text-slate-600 mb-1">
            내용
          </label>
          <textarea
            id="content"
            value={content}
            onChange={e => setContent(e.target.value)}
            rows={8}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
            placeholder="누구에게도 말하지 못했던 이야기를 편안하게 털어놓으세요. 당신의 이야기에 귀 기울일 준비가 되어 있습니다."
            required
          />
        </div>
        <div className="flex justify-end gap-2">
           <button
            type="button"
            onClick={() => setIsExpanded(false)}
            className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 rounded-md hover:bg-slate-200 transition-colors"
          >
            취소
          </button>
          <button
            type="submit"
            className="px-6 py-2 text-sm font-semibold text-white bg-primary rounded-md hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-primary-light focus:ring-offset-2"
          >
            글쓰기
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;
