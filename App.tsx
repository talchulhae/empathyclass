
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Board from './components/Board';
import PostDetail from './components/PostDetail';
import CounselorAuth from './components/CounselorAuth';
import CounselorMyPage from './components/CounselorMyPage';
import CounselorDirectory from './components/CounselorDirectory';
import LoadingSpinner from './components/LoadingSpinner';

import { Post, User, Counselor, AiAuthorNames } from './types';
import { AiPersona, generateAIComment, generateAIPost } from './services/geminiService';
import * as counselingService from './services/counselingService';
import * as googleAuth from './services/googleAuthService';

type View = 'board' | 'post_detail' | 'counselor_auth' | 'counselor_mypage' | 'counselor_directory';

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [counselors, setCounselors] = useState<Counselor[]>([]);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentCounselor, setCurrentCounselor] = useState<Counselor | null>(null);
  const [view, setView] = useState<View>('board');
  const [isLoading, setIsLoading] = useState(true);

  // Helper to fetch and set posts, updating a specific post if needed
  const refreshPosts = (updatedPostId?: string) => {
    const allPosts = counselingService.getAllPosts();
    setPosts(allPosts);
    if (updatedPostId && selectedPost && selectedPost.id === updatedPostId) {
        const freshPostData = allPosts.find(p => p.id === updatedPostId);
        setSelectedPost(freshPostData || null);
    }
  };

  const generateAndAddInitialAiComments = async (post: Post) => {
    const personas = [AiPersona.GONGGAM_SCHOOL, AiPersona.HEART_KEEPER, AiPersona.HOPE_MESSENGER];
    const commentPromises = personas.map(persona => 
      generateAIComment(post.content, persona).then(commentText => {
        const authorName = AiAuthorNames[persona as keyof typeof AiAuthorNames];
        counselingService.addComment(post.id, commentText, authorName, true);
      }).catch(err => console.error(`Failed to generate comment for ${persona}:`, err))
    );
    await Promise.all(commentPromises);
  };
  
  useEffect(() => {
    const init = async () => {
      setIsLoading(true);
      const user = await googleAuth.getIdentity();
      setCurrentUser(user);
      
      const initialPosts = counselingService.getAllPosts();
      const allCounselors = counselingService.getAllCounselors();
      setCounselors(allCounselors);

      // --- DEVELOPMENT: Temporarily disable automatic AI comment generation to avoid hitting API quota ---
      /*
      const postsNeedingComments = initialPosts.filter(p => p.comments.filter(c => c.isAI).length === 0);
      
      if (postsNeedingComments.length > 0) {
        await Promise.all(postsNeedingComments.map(p => generateAndAddInitialAiComments(p)));
      }
      */
      
      refreshPosts();
      setIsLoading(false);
    };
    init();
  }, []);

  // AI 자동 포스팅 기능
  // --- DEVELOPMENT: Temporarily disable automatic AI post creation to avoid hitting API quota ---
  /*
  useEffect(() => {
    const createAIPost = async () => {
        console.log("AI가 새로운 고민 글을 생성합니다...");
        try {
            const newPostData = await generateAIPost();

            const aiUser: User = {
                id: `ai-user-${Date.now()}`,
                name: newPostData.authorName,
                email: 'ai-generated@example.com'
            };

            const newPost = counselingService.addPost(
                newPostData.title,
                newPostData.content,
                aiUser
            );

            await generateAndAddInitialAiComments(newPost);
            
            refreshPosts();
            console.log("새로운 AI 글이 추가되었습니다:", newPost.title);
        } catch (error) {
            console.error("AI 글 생성에 실패했습니다:", error);
        }
    };

    const ONE_HOUR = 60 * 60 * 1000;
    const intervalId = window.setInterval(createAIPost, ONE_HOUR);

    return () => {
        clearInterval(intervalId);
    };
  }, []);
  */


  const handleSelectPost = (post: Post) => {
    setSelectedPost(post);
    setView('post_detail');
  };

  const handleBackToBoard = () => {
    setSelectedPost(null);
    setView('board');
  };

  const handleAddPost = async (title: string, content: string) => {
    if (!currentUser) return;
    setIsLoading(true);
    const newPost = counselingService.addPost(title, content, currentUser);
    
    await generateAndAddInitialAiComments(newPost);
    
    refreshPosts();
    setIsLoading(false);
  };

  const handleAddComment = (postId: string, content: string) => {
    if (!currentCounselor) return;
    counselingService.addComment(postId, content, currentCounselor.name, false);
    refreshPosts(postId);
  };

  const handleLogin = async () => {
    const user = await googleAuth.signIn();
    setCurrentUser(user);
  };

  const handleGeneralLogout = async () => {
    await googleAuth.signOut();
    setCurrentUser(null);
  };

  const handleCounselorLoginClick = () => {
    setView('counselor_auth');
  };

  const handleCounselorRegister = (data: Omit<Counselor, 'id' | 'referralCode' | 'referrals' | 'paymentStatus'>, referralCode?: string) => {
    let counselor: Counselor | undefined;
    
    if (data.name === '이수민') {
        counselor = counselingService.getCounselorById('c1');
    } else {
        counselor = counselingService.getCounselorByCode(data.name) || counselingService.createCounselor(data, referralCode);
    }
    
    if (counselor) {
        setCurrentCounselor(counselor);
        setView('counselor_mypage');
    }
  };


  const handleCounselorLogout = () => {
    setCurrentCounselor(null);
  };
  
  const handleMyPageClick = () => {
    setView('counselor_mypage');
  };

  const handleCounselorDirectoryClick = () => {
    setView('counselor_directory');
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center py-20">
          <LoadingSpinner />
        </div>
      );
    }

    switch (view) {
      case 'post_detail':
        return selectedPost && <PostDetail post={selectedPost} currentCounselor={currentCounselor} onAddComment={handleAddComment} onBack={handleBackToBoard} />;
      case 'counselor_auth':
        return <CounselorAuth onRegister={handleCounselorRegister} onBack={handleBackToBoard} />;
      case 'counselor_mypage':
        return <CounselorMyPage counselor={currentCounselor} onBack={handleBackToBoard} />;
      case 'counselor_directory':
        return <CounselorDirectory counselors={counselors} currentUser={currentUser} onBack={handleBackToBoard} />;
      case 'board':
      default:
        return <Board posts={posts} onSelectPost={handleSelectPost} currentUser={currentUser} onAddPost={handleAddPost} onLogin={handleLogin} />;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      <Header 
        currentUser={currentUser}
        currentCounselor={currentCounselor}
        onLogoClick={handleBackToBoard}
        onMyPageClick={handleMyPageClick}
        onCounselorLoginClick={handleCounselorLoginClick}
        onCounselorDirectoryClick={handleCounselorDirectoryClick}
        onGeneralLogout={handleGeneralLogout}
        onCounselorLogout={handleCounselorLogout}
      />
      <main className="container mx-auto p-4 md:p-6">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
