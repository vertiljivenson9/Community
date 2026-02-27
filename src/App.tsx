import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useCommunity } from '@/contexts/CommunityContext';
import { themeManager } from '@/lib/themes';
import { supabase } from '@/lib/supabase';
import { LoginForm } from '@/components/auth/LoginForm';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { CommunityList } from '@/components/communities/CommunityList';
import { PostCard } from '@/components/feed/PostCard';
import { CreatePost } from '@/components/feed/CreatePost';
import { EventList } from '@/components/events/EventList';
import { PollList } from '@/components/polls/PollList';
import { UserProfile } from '@/components/profile/UserProfile';
import { SettingsMenu } from '@/components/settings/SettingsMenu';
import { Loader } from '@/components/Loader';
import { useTranslation } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { 
  Home, 
  Users, 
  Calendar, 
  BarChart3, 
  User, 
  LogOut, 
  ChevronLeft,
  Bell,
  Sparkles,
  Compass,
  Heart,
  ExternalLink
} from 'lucide-react';

interface Post {
  id: string;
  community_id: string;
  category_id: string | null;
  author_id: string;
  title: string;
  content: string;
  is_pinned: boolean;
  is_locked: boolean;
  views_count: number;
  replies_count: number;
  last_reply_at: string | null;
  last_reply_by: string | null;
  created_at: string;
  updated_at: string;
  author?: { full_name: string; avatar_url: string | null };
  category?: { name: string };
  media?: { cloudinary_url: string; file_type: string }[];
}

// Footer Component
function Footer() {
  const { t, lang } = useTranslation();
  const paypalUrl = 'https://paypal.me/JivensonVertil';
  
  return (
    <footer className="bg-muted/50 border-t mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img 
              src="https://res.cloudinary.com/dcclzhsim/video/upload/e_loop/v1700000000/_users_6effaa63-f16b-4619-b303-f537c7d4ea75_generated_b188b2af-2c6c-4b18-b7fe-cf91b18a6cbd_generated_video_r5gcce.gif" 
              alt="Community Hub" 
              className="h-8 w-8"
            />
            <div>
              <p className="font-semibold">Community Hub</p>
              <p className="text-xs text-muted-foreground">{t('settings.version')}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <span>© {t('settings.year')} {t('settings.rights')}</span>
            <span className="hidden md:inline">•</span>
            <span className="flex items-center gap-1">
              {t('settings.developer')}: <span className="font-medium text-foreground">{t('settings.author')}</span>
            </span>
          </div>
          
          <a
            href={paypalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-primary hover:underline"
          >
            <Heart className="h-4 w-4" />
            {t('settings.donate')}
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const { user, profile, loading: authLoading, signOut } = useAuth();
  const { currentCommunity, setCurrentCommunity, membership } = useCommunity();
  const { t, lang } = useTranslation();
  const [showRegister, setShowRegister] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(false);
  const [activeTab, setActiveTab] = useState('feed');

  // Set user ID for theme manager
  useEffect(() => {
    themeManager.setUserId(user?.id || null);
  }, [user]);

  // Load posts when in a community
  useEffect(() => {
    if (currentCommunity) {
      loadPosts();
      loadCategories();
    }
  }, [currentCommunity]);

  const loadPosts = async () => {
    if (!currentCommunity) return;
    
    setLoadingPosts(true);
    const { data } = await supabase
      .from('posts')
      .select(`
        *,
        author:users(full_name, avatar_url),
        category:categories(name),
        media:post_media(media(cloudinary_url, file_type))
      `)
      .eq('community_id', currentCommunity.id)
      .order('is_pinned', { ascending: false })
      .order('created_at', { ascending: false });
    
    if (data) {
      const postsWithMedia = data.map((post: any) => ({
        ...post,
        media: post.media?.map((m: any) => m.media) || [],
      }));
      setPosts(postsWithMedia);
    }
    setLoadingPosts(false);
  };

  const loadCategories = async () => {
    if (!currentCommunity) return;
    
    const { data } = await supabase
      .from('categories')
      .select('id, name')
      .eq('community_id', currentCommunity.id)
      .order('order', { ascending: true });
    
    if (data) {
      setCategories(data);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    setCurrentCommunity(null);
  };

  // Auth loading state
  if (authLoading) {
    return <Loader isLoading={true} />;
  }

  // Not authenticated - show auth forms
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            {/* Logo */}
            <div className="text-center mb-8">
              <img 
                src="https://res.cloudinary.com/dcclzhsim/video/upload/e_loop/v1700000000/_users_6effaa63-f16b-4619-b303-f537c7d4ea75_generated_b188b2af-2c6c-4b18-b7fe-cf91b18a6cbd_generated_video_r5gcce.gif" 
                alt="Community Hub" 
                className="h-24 w-24 mx-auto mb-4"
              />
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-purple-600 to-pink-500 bg-clip-text text-transparent">
                Community Hub
              </h1>
              <p className="text-muted-foreground mt-2">{t('auth.subtitle')}</p>
            </div>
            
            {showRegister ? (
              <RegisterForm onToggle={() => setShowRegister(false)} />
            ) : (
              <LoginForm onToggle={() => setShowRegister(true)} />
            )}
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Authenticated but no community selected - show community list
  if (!currentCommunity) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5 flex flex-col">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-40">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src="https://res.cloudinary.com/dcclzhsim/video/upload/e_loop/v1700000000/_users_6effaa63-f16b-4619-b303-f537c7d4ea75_generated_b188b2af-2c6c-4b18-b7fe-cf91b18a6cbd_generated_video_r5gcce.gif" 
                alt="Community Hub" 
                className="h-10 w-10"
              />
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                Community Hub
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <SettingsMenu />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="gap-2 hover:bg-primary/10">
                    <Avatar className="h-9 w-9 border-2 border-primary/20">
                      <AvatarImage src={profile?.avatar_url || undefined} />
                      <AvatarFallback className="bg-gradient-to-br from-primary to-purple-600 text-white">
                        {profile?.full_name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem onClick={() => setActiveTab('profile')} className="gap-2">
                    <User className="h-4 w-4" />
                    {t('nav.profile')}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="gap-2 text-destructive">
                    <LogOut className="h-4 w-4" />
                    {t('nav.logout')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 container mx-auto px-4 py-8">
          {activeTab === 'profile' ? (
            <div className="max-w-4xl mx-auto">
              <Button 
                variant="ghost" 
                className="mb-4 hover:bg-primary/10"
                onClick={() => setActiveTab('communities')}
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                {t('nav.back')}
              </Button>
              <UserProfile />
            </div>
          ) : (
            <CommunityList />
          )}
        </main>
        
        <Footer />
      </div>
    );
  }

  // Authenticated and in a community - show community dashboard
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5 flex flex-col">
      <Loader isLoading={loadingPosts} />

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setCurrentCommunity(null)}
              className="hover:bg-primary/10"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              {currentCommunity.logo_url ? (
                <img 
                  src={currentCommunity.logo_url} 
                  alt="" 
                  className="h-10 w-10 rounded-full object-cover border-2 border-primary/20"
                />
              ) : (
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
                  <span className="text-lg font-bold text-white">
                    {currentCommunity.name.charAt(0)}
                  </span>
                </div>
              )}
              <div className="hidden sm:block">
                <h1 className="font-semibold text-lg">{currentCommunity.name}</h1>
                <p className="text-xs text-muted-foreground">
                  {membership?.role === 'admin' ? '⭐ ' + t('community.admin') : 
                   membership?.role === 'moderator' ? '🔧 ' + t('community.moderator') : '👤 ' + t('community.member')}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hover:bg-primary/10 relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center">
                3
              </span>
            </Button>
            <SettingsMenu />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2 hover:bg-primary/10">
                  <Avatar className="h-9 w-9 border-2 border-primary/20">
                    <AvatarImage src={profile?.avatar_url || undefined} />
                    <AvatarFallback className="bg-gradient-to-br from-primary to-purple-600 text-white">
                      {profile?.full_name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem onClick={() => setActiveTab('profile')} className="gap-2">
                  <User className="h-4 w-4" />
                  {t('nav.profile')}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="gap-2 text-destructive">
                  <LogOut className="h-4 w-4" />
                  {t('nav.logout')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 bg-white/80 backdrop-blur-md border-r sticky top-16 h-[calc(100vh-4rem)]">
          <div className="p-4 space-y-2">
            <Button 
              variant={activeTab === 'feed' ? 'default' : 'ghost'}
              className={`w-full justify-start gap-3 ${
                activeTab === 'feed' ? 'bg-gradient-to-r from-primary to-purple-600' : 'hover:bg-primary/10'
              }`}
              onClick={() => setActiveTab('feed')}
            >
              <Home className="h-5 w-5" />
              {t('nav.feed')}
            </Button>
            <Button 
              variant={activeTab === 'events' ? 'default' : 'ghost'}
              className={`w-full justify-start gap-3 ${
                activeTab === 'events' ? 'bg-gradient-to-r from-primary to-purple-600' : 'hover:bg-primary/10'
              }`}
              onClick={() => setActiveTab('events')}
            >
              <Calendar className="h-5 w-5" />
              {t('nav.events')}
            </Button>
            <Button 
              variant={activeTab === 'polls' ? 'default' : 'ghost'}
              className={`w-full justify-start gap-3 ${
                activeTab === 'polls' ? 'bg-gradient-to-r from-primary to-purple-600' : 'hover:bg-primary/10'
              }`}
              onClick={() => setActiveTab('polls')}
            >
              <BarChart3 className="h-5 w-5" />
              {t('nav.polls')}
            </Button>
            <Button 
              variant={activeTab === 'members' ? 'default' : 'ghost'}
              className={`w-full justify-start gap-3 ${
                activeTab === 'members' ? 'bg-gradient-to-r from-primary to-purple-600' : 'hover:bg-primary/10'
              }`}
              onClick={() => setActiveTab('members')}
            >
              <Users className="h-5 w-5" />
              {t('nav.members')}
            </Button>
            <Button 
              variant={activeTab === 'explore' ? 'default' : 'ghost'}
              className={`w-full justify-start gap-3 ${
                activeTab === 'explore' ? 'bg-gradient-to-r from-primary to-purple-600' : 'hover:bg-primary/10'
              }`}
              onClick={() => setActiveTab('explore')}
            >
              <Compass className="h-5 w-5" />
              {t('nav.explore')}
            </Button>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 min-w-0">
          <div className="container mx-auto px-4 py-6 max-w-4xl">
            {activeTab === 'feed' && (
              <div className="space-y-6">
                <CreatePost categories={categories} onPostCreated={loadPosts} />
                <div className="space-y-4">
                  {posts.map((post) => (
                    <PostCard key={post.id} post={post} onUpdate={loadPosts} />
                  ))}
                  {posts.length === 0 && (
                    <div className="text-center py-16">
                      <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center">
                        <Sparkles className="h-12 w-12 text-primary/50" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{t('post.welcome')} {currentCommunity.name}!</h3>
                      <p className="text-muted-foreground mb-4">{t('post.noPosts')}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'events' && <EventList />}
            {activeTab === 'polls' && <PollList />}
            {activeTab === 'members' && (
              <div className="text-center py-16">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center">
                  <Users className="h-12 w-12 text-primary/50" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{t('nav.members')}</h3>
                <p className="text-muted-foreground">Próximamente disponible</p>
              </div>
            )}
            {activeTab === 'explore' && (
              <div className="text-center py-16">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center">
                  <Compass className="h-12 w-12 text-primary/50" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{t('nav.explore')}</h3>
                <p className="text-muted-foreground">Próximamente disponible</p>
              </div>
            )}
            {activeTab === 'profile' && <UserProfile />}
          </div>
        </main>
      </div>
      
      <Footer />
    </div>
  );
}

export default App;
