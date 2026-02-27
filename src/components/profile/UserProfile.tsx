import { useEffect, useState, useRef } from 'react';
import { supabase, uploadToCloudinary } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Camera, Image, Trash2, Loader2, User, MapPin, Phone, Calendar, Edit2, Save, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Media {
  id: string;
  community_id: string;
  uploaded_by: string;
  file_type: 'image' | 'video' | 'audio' | 'document';
  cloudinary_public_id: string;
  cloudinary_url: string;
  thumbnail_url: string | null;
  width: number | null;
  height: number | null;
  duration: number | null;
  file_size: number | null;
  metadata: any;
  created_at: string;
}

export function UserProfile() {
  const { user, profile, refreshProfile, calculateAge } = useAuth();
  const [media, setMedia] = useState<Media[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  
  // Form fields
  const [fullName, setFullName] = useState(profile?.full_name || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [location, setLocation] = useState(profile?.location || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [mediaToDelete, setMediaToDelete] = useState<Media | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (user) {
      loadMedia();
    }
  }, [user]);

  // Update form when profile changes
  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || '');
      setBio(profile.bio || '');
      setLocation(profile.location || '');
      setPhone(profile.phone || '');
    }
  }, [profile]);

  const loadMedia = async () => {
    if (!user) return;
    
    setLoading(true);
    const { data } = await supabase
      .from('media')
      .select(`
        *,
        community:communities(name)
      `)
      .eq('uploaded_by', user.id)
      .order('created_at', { ascending: false });
    
    if (data) {
      setMedia(data as Media[]);
    }
    setLoading(false);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    setUploading(true);
    try {
      const result = await uploadToCloudinary(file, `avatars/${user.id}`);
      
      await (supabase as any)
        .from('users')
        .update({ 
          avatar_url: result.url,
          avatar_public_id: result.public_id 
        })
        .eq('id', user.id);
      
      await refreshProfile();
    } catch (error) {
      console.error('Error uploading avatar:', error);
    }
    setUploading(false);
  };

  const handleUpdateProfile = async () => {
    if (!user) return;
    setSaving(true);

    await (supabase as any)
      .from('users')
      .update({ 
        full_name: fullName,
        bio: bio,
        location: location,
        phone: phone,
      })
      .eq('id', user.id);
    
    await refreshProfile();
    setEditing(false);
    setSaving(false);
  };

  const handleDeleteMedia = async () => {
    if (!mediaToDelete) return;

    // Delete from Cloudinary via edge function
    await supabase.functions.invoke('delete-cloudinary-image', {
      body: { public_id: mediaToDelete.cloudinary_public_id },
    });

    // Delete from database
    await supabase.from('media').delete().eq('id', mediaToDelete.id);

    setDeleteDialogOpen(false);
    setMediaToDelete(null);
    loadMedia();
  };

  const getAge = () => {
    if (profile?.birth_date) {
      return calculateAge(profile.birth_date);
    }
    return null;
  };

  if (!user || !profile) {
    return <div className="text-center py-8">Cargando perfil...</div>;
  }

  const age = getAge();

  return (
    <div className="space-y-6">
      {/* Profile Header Card */}
      <Card className="border-2 border-primary/10 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-primary/30 via-purple-500/30 to-pink-500/30" />
        <CardContent className="relative pt-0">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-6 -mt-16 mb-6">
            {/* Avatar */}
            <div className="relative">
              <Avatar className="h-32 w-32 border-4 border-white shadow-xl">
                <AvatarImage src={profile.avatar_url || undefined} />
                <AvatarFallback className="text-4xl bg-gradient-to-br from-primary to-purple-600 text-white">
                  {profile.full_name?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleAvatarUpload}
                className="hidden"
              />
              <Button
                variant="secondary"
                size="icon"
                className="absolute -bottom-2 -right-2 h-10 w-10 rounded-full shadow-lg"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
              >
                {uploading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Camera className="h-5 w-5" />
                )}
              </Button>
            </div>

            {/* User Info */}
            <div className="flex-1 pb-2">
              <h2 className="text-3xl font-bold">{profile.full_name}</h2>
              <p className="text-muted-foreground">{profile.email}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {age && (
                  <Badge variant="secondary" className="bg-primary/10">
                    <Calendar className="h-3 w-3 mr-1" />
                    {age} años
                  </Badge>
                )}
                {profile.location && (
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                    <MapPin className="h-3 w-3 mr-1" />
                    {profile.location}
                  </Badge>
                )}
                <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                  <User className="h-3 w-3 mr-1" />
                  {profile.auth_provider === 'google' ? 'Google' : 'Email'}
                </Badge>
              </div>
            </div>

            {/* Edit Button */}
            <Button
              variant={editing ? "default" : "outline"}
              onClick={() => editing ? handleUpdateProfile() : setEditing(true)}
              disabled={saving}
              className={editing ? "bg-gradient-to-r from-primary to-purple-600" : ""}
            >
              {saving ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : editing ? (
                <Save className="h-4 w-4 mr-2" />
              ) : (
                <Edit2 className="h-4 w-4 mr-2" />
              )}
              {editing ? 'Guardar' : 'Editar perfil'}
            </Button>
            {editing && (
              <Button variant="ghost" onClick={() => setEditing(false)}>
                <X className="h-4 w-4 mr-2" />
                Cancelar
              </Button>
            )}
          </div>

          {/* Bio */}
          {editing ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Nombre completo</Label>
                  <Input
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Ubicación
                  </Label>
                  <Input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Tu ciudad/país"
                    className="h-12"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Teléfono
                </Label>
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Tu número de teléfono"
                  className="h-12"
                />
              </div>
              <div className="space-y-2">
                <Label>Sobre mí</Label>
                <Textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Cuéntanos sobre ti..."
                  rows={3}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {profile.bio && (
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-1">Sobre mí</h4>
                  <p className="text-foreground">{profile.bio}</p>
                </div>
              )}
              {profile.phone && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>{profile.phone}</span>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Media Gallery */}
      <Tabs defaultValue="images" className="w-full">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-1">
          <TabsTrigger value="images" className="flex items-center gap-2">
            <Image className="h-4 w-4" />
            Mis imágenes ({media.length})
          </TabsTrigger>
        </TabsList>
        <TabsContent value="images" className="mt-6">
          {loading ? (
            <div className="text-center py-8">
              <Loader2 className="h-8 w-8 animate-spin mx-auto" />
            </div>
          ) : media.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <Image className="h-10 w-10 text-primary/50" />
              </div>
              <h3 className="text-lg font-medium mb-2">No has subido imágenes aún</h3>
              <p className="text-muted-foreground">Las imágenes que subas en tus publicaciones aparecerán aquí</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {media.map((item) => (
                <div key={item.id} className="relative group aspect-square">
                  <img
                    src={item.cloudinary_url}
                    alt=""
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center gap-2">
                    <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                      <DialogTrigger asChild>
                        <Button
                          variant="destructive"
                          size="icon"
                          onClick={() => setMediaToDelete(item)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>¿Eliminar imagen?</DialogTitle>
                          <DialogDescription>
                            Esta acción no se puede deshacer. La imagen se eliminará permanentemente de Cloudinary.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
                            Cancelar
                          </Button>
                          <Button variant="destructive" onClick={handleDeleteMedia}>
                            <Trash2 className="h-4 w-4 mr-2" />
                            Eliminar permanentemente
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-xs text-white bg-black/50 px-2 py-1 rounded truncate">
                      {(item as any).community?.name || 'Comunidad'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
