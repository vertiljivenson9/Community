import { useEffect, useState, useRef } from 'react';
import { useCommunity } from '@/contexts/CommunityContext';
import { uploadToCloudinary } from '@/lib/supabase';
import { useTranslation } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Users, ArrowRight, LogOut, UserPlus, Camera, X, Loader2, ImageIcon } from 'lucide-react';
import { Loader } from '@/components/Loader';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';

export function CommunityList() {
  const { t, lang } = useTranslation();
  const { communities, memberships, loading, loadCommunities, loadUserMemberships, createCommunity, joinCommunity, leaveCommunity, setCurrentCommunity } = useCommunity();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newCommunity, setNewCommunity] = useState({
    name: '',
    slug: '',
    description: '',
    max_members: 50,
  });
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadCommunities();
    loadUserMemberships();
  }, []);

  const handleLogoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      setLogoPreview(URL.createObjectURL(file));
      setError(null);
    }
  };

  const removeLogo = () => {
    setLogoFile(null);
    setLogoPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    // Validation
    if (!newCommunity.name.trim()) {
      setError('El nombre de la comunidad es obligatorio');
      return;
    }
    if (!newCommunity.slug.trim()) {
      setError('La URL única es obligatoria');
      return;
    }

    setCreating(true);

    try {
      let logoUrl = null;
      let logoPublicId = null;

      // Upload logo to Cloudinary if selected
      if (logoFile) {
        try {
          const result = await uploadToCloudinary(logoFile, 'community_logos');
          logoUrl = result.url;
          logoPublicId = result.public_id;
        } catch (uploadErr: any) {
          console.error('Error uploading logo:', uploadErr);
          setError('Error al subir el logo: ' + (uploadErr.message || 'Error desconocido'));
          setCreating(false);
          return;
        }
      }

      const { error: createError, community } = await createCommunity({
        name: newCommunity.name.trim(),
        slug: newCommunity.slug.trim(),
        description: newCommunity.description.trim() || null,
        logo_url: logoUrl,
        logo_public_id: logoPublicId,
        max_members: newCommunity.max_members || 50,
      });

      if (createError) {
        console.error('Error creating community:', createError);
        setError(createError.message || 'Error al crear la comunidad');
        setCreating(false);
        return;
      }

      if (community) {
        // Reset form
        setIsCreateOpen(false);
        setNewCommunity({ name: '', slug: '', description: '', max_members: 50 });
        setLogoFile(null);
        setLogoPreview(null);
        setError(null);
        
        // Reload data
        await loadCommunities();
        await loadUserMemberships();
        
        // Auto-enter the new community
        setCurrentCommunity(community);
      }
    } catch (err: any) {
      console.error('Unexpected error:', err);
      setError(err.message || 'Error inesperado al crear la comunidad');
    }

    setCreating(false);
  };

  const handleJoin = async (communityId: string) => {
    await joinCommunity(communityId);
  };

  const handleLeave = async (communityId: string) => {
    await leaveCommunity(communityId);
  };

  const isMember = (communityId: string) => {
    return memberships.some(m => m.community_id === communityId);
  };

  if (loading) {
    return <Loader isLoading={true} />;
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4 py-8">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-primary via-purple-600 to-pink-500 bg-clip-text text-transparent">
          {t('community.discover')}
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          {t('community.subtitle')}
        </p>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="h-14 px-8 text-lg bg-gradient-to-r from-primary to-purple-600 hover:opacity-90 shadow-lg">
              <Plus className="mr-2 h-5 w-5" />
              {t('community.create')}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl">{t('community.createNew')}</DialogTitle>
              <DialogDescription>
                Crea un espacio único para tu comunidad
              </DialogDescription>
            </DialogHeader>
            
            {error && (
              <Alert variant="destructive" className="mt-4">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            
            <form onSubmit={handleCreate} className="space-y-6 mt-4">
              {/* Logo Upload */}
              <div className="space-y-2">
                <Label>{t('community.logo')}</Label>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleLogoSelect}
                  className="hidden"
                />
                
                {logoPreview ? (
                  <div className="relative w-32 h-32 mx-auto">
                    <img
                      src={logoPreview}
                      alt="Logo preview"
                      className="w-full h-full object-cover rounded-full border-4 border-primary/20"
                    />
                    <button
                      type="button"
                      onClick={removeLogo}
                      className="absolute -top-2 -right-2 bg-destructive text-white rounded-full p-1 shadow-lg hover:bg-destructive/90"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-32 h-32 mx-auto rounded-full border-4 border-dashed border-primary/30 flex flex-col items-center justify-center gap-2 hover:border-primary/50 hover:bg-primary/5 transition-colors"
                  >
                    <Camera className="h-8 w-8 text-primary/50" />
                    <span className="text-xs text-muted-foreground">{t('community.uploadLogo')}</span>
                  </button>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">{t('community.name')} *</Label>
                <Input
                  id="name"
                  value={newCommunity.name}
                  onChange={(e) => setNewCommunity({ 
                    ...newCommunity, 
                    name: e.target.value,
                    slug: e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
                  })}
                  placeholder="Ej: Vecinos Unidos"
                  required
                  className="h-12"
                  disabled={creating}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="slug">{t('community.slug')} *</Label>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground text-sm whitespace-nowrap">c/</span>
                  <Input
                    id="slug"
                    value={newCommunity.slug}
                    onChange={(e) => setNewCommunity({ ...newCommunity, slug: e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') })}
                    placeholder="vecinos-unidos"
                    required
                    className="flex-1"
                    disabled={creating}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">{t('community.description')}</Label>
                <Textarea
                  id="description"
                  value={newCommunity.description}
                  onChange={(e) => setNewCommunity({ ...newCommunity, description: e.target.value })}
                  placeholder="Describe el propósito de tu comunidad..."
                  rows={3}
                  disabled={creating}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="max_members">{t('community.maxMembers')}</Label>
                <Input
                  id="max_members"
                  type="number"
                  value={newCommunity.max_members}
                  onChange={(e) => setNewCommunity({ ...newCommunity, max_members: parseInt(e.target.value) || 50 })}
                  min={1}
                  max={1000}
                  disabled={creating}
                />
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 bg-gradient-to-r from-primary to-purple-600"
                disabled={creating}
              >
                {creating ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    {t('community.creating')}
                  </>
                ) : (
                  <>
                    <Plus className="mr-2 h-5 w-5" />
                    {t('community.create')}
                  </>
                )}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
          <TabsTrigger value="all">{t('nav.allCommunities')}</TabsTrigger>
          <TabsTrigger value="my">
            {t('nav.myCommunities')} {memberships.length > 0 && `(${memberships.length})`}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="my" className="mt-6">
          {memberships.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <Users className="h-10 w-10 text-primary/50" />
              </div>
              <h3 className="text-lg font-medium mb-2">{t('community.notMember')}</h3>
              <p className="text-muted-foreground mb-4">{t('community.joinOrCreate')}</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {memberships.map((membership) => (
                <Card key={membership.id} className="group hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-primary/20 overflow-hidden">
                  <div className="h-24 bg-gradient-to-r from-primary/20 to-purple-500/20 relative">
                    {membership.community.logo_url ? (
                      <img
                        src={membership.community.logo_url}
                        alt=""
                        className="absolute -bottom-8 left-4 w-16 h-16 rounded-full border-4 border-white shadow-lg object-cover"
                      />
                    ) : (
                      <div className="absolute -bottom-8 left-4 w-16 h-16 rounded-full border-4 border-white shadow-lg bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
                        <span className="text-xl font-bold text-white">
                          {membership.community.name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>
                  <CardHeader className="pt-10">
                    <CardTitle className="text-lg">{membership.community.name}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {membership.community.description || 'Sin descripción'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          membership.role === 'admin' 
                            ? 'bg-purple-100 text-purple-700' 
                            : membership.role === 'moderator'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-green-100 text-green-700'
                        }`}>
                          {membership.role === 'admin' ? t('community.admin') : 
                           membership.role === 'moderator' ? t('community.moderator') : t('community.member')}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleLeave(membership.community_id)}
                          className="text-destructive hover:bg-destructive/10"
                        >
                          <LogOut className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => setCurrentCommunity(membership.community)}
                          className="bg-gradient-to-r from-primary to-purple-600"
                        >
                          {t('community.enter')}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="all" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {communities.map((community) => {
              const member = isMember(community.id);
              
              return (
                <Card key={community.id} className="group hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-primary/20 overflow-hidden">
                  <div className="h-24 bg-gradient-to-r from-primary/20 to-purple-500/20 relative">
                    {community.logo_url ? (
                      <img
                        src={community.logo_url}
                        alt=""
                        className="absolute -bottom-8 left-4 w-16 h-16 rounded-full border-4 border-white shadow-lg object-cover"
                      />
                    ) : (
                      <div className="absolute -bottom-8 left-4 w-16 h-16 rounded-full border-4 border-white shadow-lg bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
                        <span className="text-xl font-bold text-white">
                          {community.name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>
                  <CardHeader className="pt-10">
                    <CardTitle className="text-lg">{community.name}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {community.description || 'Sin descripción'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>Max. {community.max_members}</span>
                      </div>
                      {member ? (
                        <Button
                          size="sm"
                          onClick={() => setCurrentCommunity(community)}
                          className="bg-gradient-to-r from-primary to-purple-600"
                        >
                          {t('community.enter')}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleJoin(community.id)}
                          className="border-2 hover:bg-primary/5"
                        >
                          <UserPlus className="mr-2 h-4 w-4" />
                          {t('community.join')}
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          {communities.length === 0 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <ImageIcon className="h-10 w-10 text-primary/50" />
              </div>
              <h3 className="text-lg font-medium mb-2">{t('community.noCommunities')}</h3>
              <p className="text-muted-foreground mb-4">{t('community.beFirst')}</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
