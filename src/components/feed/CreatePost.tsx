import { useState, useRef } from 'react';
import { supabase, uploadToCloudinary } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import { useCommunity } from '@/contexts/CommunityContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Image, X, Loader2 } from 'lucide-react';

interface CreatePostProps {
  categories: { id: string; name: string }[];
  onPostCreated: () => void;
}

interface MediaRecord {
  id: string;
  community_id: string;
  uploaded_by: string;
  file_type: string;
  cloudinary_public_id: string;
  cloudinary_url: string;
  thumbnail_url: string | null;
}

export function CreatePost({ categories, onPostCreated }: CreatePostProps) {
  const { user } = useAuth();
  const { currentCommunity } = useCommunity();
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      setImages((prev) => [...prev, ...files]);
      const urls = files.map((file) => URL.createObjectURL(file));
      setImageUrls((prev) => [...prev, ...urls]);
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setImageUrls((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !currentCommunity) return;

    setSubmitting(true);
    setUploading(true);

    try {
      // Upload images to Cloudinary
      const mediaRecords: MediaRecord[] = [];
      for (const image of images) {
        const result = await uploadToCloudinary(image, `community_${currentCommunity.id}`);
        const { data: mediaData } = await supabase
          .from('media')
          .insert({
            community_id: currentCommunity.id,
            uploaded_by: user.id,
            file_type: 'image',
            cloudinary_public_id: result.public_id,
            cloudinary_url: result.url,
            thumbnail_url: result.thumbnail_url,
          } as any)
          .select()
          .single();
        
        if (mediaData) {
          mediaRecords.push(mediaData as MediaRecord);
        }
      }

      // Create post
      const { data: post } = await supabase
        .from('posts')
        .insert({
          community_id: currentCommunity.id,
          category_id: categoryId || null,
          author_id: user.id,
          title,
          content,
        } as any)
        .select()
        .single();

      // Link media to post
      if (post && mediaRecords.length > 0) {
        const postMediaData = mediaRecords.map((media, idx) => ({
          post_id: (post as any).id,
          media_id: media.id,
          order: idx,
        }));
        await supabase.from('post_media').insert(postMediaData as any);
      }

      // Reset form
      setTitle('');
      setContent('');
      setCategoryId('');
      setImages([]);
      setImageUrls([]);
      setIsOpen(false);
      onPostCreated();
    } catch (error) {
      console.error('Error creating post:', error);
    } finally {
      setSubmitting(false);
      setUploading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="w-full justify-start gap-2" variant="outline">
          <Plus className="h-4 w-4" />
          Crear nueva publicación
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Nueva publicación</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Título</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="¿De qué quieres hablar?"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Categoría</Label>
            <Select value={categoryId} onValueChange={setCategoryId}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona una categoría (opcional)" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Contenido</Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Escribe tu mensaje..."
              rows={4}
              required
            />
          </div>

          {/* Image Preview */}
          {imageUrls.length > 0 && (
            <div className="grid grid-cols-3 gap-2">
              {imageUrls.map((url, idx) => (
                <div key={idx} className="relative">
                  <img
                    src={url}
                    alt=""
                    className="w-full h-20 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute -top-1 -right-1 bg-destructive text-white rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <input
              type="file"
              accept="image/*"
              multiple
              ref={fileInputRef}
              onChange={handleImageSelect}
              className="hidden"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <Image className="mr-2 h-4 w-4" />
              Agregar imágenes
            </Button>
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            disabled={submitting || !title.trim() || !content.trim()}
          >
            {submitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {uploading ? 'Subiendo imágenes...' : 'Publicando...'}
              </>
            ) : (
              'Publicar'
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
