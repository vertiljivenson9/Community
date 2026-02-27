import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Heart, MessageCircle, Share2, MoreHorizontal, Pin, Lock } from 'lucide-react';
import { formatDistanceToNow } from '@/lib/utils';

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

interface PostCardProps {
  post: Post;
  onUpdate: () => void;
}

interface Reply {
  id: string;
  post_id: string;
  author_id: string;
  content: string;
  is_solution: boolean;
  created_at: string;
  updated_at: string;
  author?: { full_name: string; avatar_url: string | null };
}

export function PostCard({ post, onUpdate }: PostCardProps) {
  const { user } = useAuth();
  const [showReplies, setShowReplies] = useState(false);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [newReply, setNewReply] = useState('');
  const [loadingReplies, setLoadingReplies] = useState(false);

  const loadReplies = async () => {
    if (loadingReplies) return;
    setLoadingReplies(true);
    
    const { data } = await supabase
      .from('replies')
      .select(`
        *,
        author:users(full_name, avatar_url)
      `)
      .eq('post_id', post.id)
      .order('created_at', { ascending: true });
    
    if (data) {
      setReplies(data as Reply[]);
    }
    setLoadingReplies(false);
  };

  const handleReply = async () => {
    if (!user || !newReply.trim()) return;

    await supabase.from('replies').insert({
      post_id: post.id,
      author_id: user.id,
      content: newReply,
    } as any);

    setNewReply('');
    loadReplies();
    onUpdate();
  };

  const toggleReplies = () => {
    if (!showReplies) {
      loadReplies();
    }
    setShowReplies(!showReplies);
  };

  return (
    <Card className={post.is_pinned ? 'border-primary' : ''}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={post.author?.avatar_url || undefined} />
              <AvatarFallback>{post.author?.full_name?.charAt(0) || 'U'}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">{post.author?.full_name || 'Usuario'}</p>
              <p className="text-xs text-muted-foreground">
                {formatDistanceToNow(new Date(post.created_at))}
                {post.category && ` · ${post.category.name}`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {post.is_pinned && <Pin className="h-4 w-4 text-primary" />}
            {post.is_locked && <Lock className="h-4 w-4 text-muted-foreground" />}
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pb-3">
        <h3 className="text-lg font-semibold mb-2">{post.title}</h3>
        <p className="text-muted-foreground whitespace-pre-wrap">{post.content}</p>
        
        {post.media && post.media.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-2">
            {post.media.map((m, idx) => (
              m.file_type === 'image' && (
                <img
                  key={idx}
                  src={m.cloudinary_url}
                  alt=""
                  className="rounded-lg object-cover w-full h-48"
                />
              )
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-0">
        <div className="flex items-center gap-4 w-full">
          <Button variant="ghost" size="sm" className="gap-2">
            <Heart className="h-4 w-4" />
            <span className="text-xs">Me gusta</span>
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="gap-2"
            onClick={toggleReplies}
          >
            <MessageCircle className="h-4 w-4" />
            <span className="text-xs">
              {post.replies_count > 0 ? `${post.replies_count} respuestas` : 'Responder'}
            </span>
          </Button>
          <Button variant="ghost" size="sm" className="gap-2">
            <Share2 className="h-4 w-4" />
            <span className="text-xs">Compartir</span>
          </Button>
        </div>
      </CardFooter>

      {/* Replies Section */}
      {showReplies && (
        <div className="px-6 pb-6 border-t pt-4">
          <div className="space-y-4">
            {replies.map((reply) => (
              <div key={reply.id} className="flex gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={reply.author?.avatar_url || undefined} />
                  <AvatarFallback>{reply.author?.full_name?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="bg-muted rounded-lg p-3">
                    <p className="text-sm font-medium">{reply.author?.full_name || 'Usuario'}</p>
                    <p className="text-sm text-muted-foreground">{reply.content}</p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatDistanceToNow(new Date(reply.created_at))}
                  </p>
                </div>
              </div>
            ))}
            
            {user && (
              <div className="flex gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={undefined} />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-2">
                  <Textarea
                    placeholder="Escribe una respuesta..."
                    value={newReply}
                    onChange={(e) => setNewReply(e.target.value)}
                    rows={2}
                  />
                  <Button size="sm" onClick={handleReply} disabled={!newReply.trim()}>
                    Responder
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}
