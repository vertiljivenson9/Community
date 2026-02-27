import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import { useCommunity } from '@/contexts/CommunityContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Clock, MapPin, Users, Plus, Check, X } from 'lucide-react';
import { format } from '@/lib/utils';

interface Event {
  id: string;
  community_id: string;
  created_by: string;
  title: string;
  description: string | null;
  location: string | null;
  event_type: 'meetup' | 'webinar' | 'workshop' | 'social';
  start_time: string;
  end_time: string;
  max_attendees: number | null;
  attendees_count: number;
  settings: any;
  created_at: string;
  creator?: { full_name: string };
  attendees?: { user_id: string; status: string }[];
}

export function EventList() {
  const { user } = useAuth();
  const { currentCommunity, membership } = useCommunity();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    location: '',
    event_type: 'meetup' as const,
    start_time: '',
    end_time: '',
    max_attendees: '',
  });

  const canCreateEvent = membership?.role === 'admin' || membership?.role === 'moderator';

  useEffect(() => {
    if (currentCommunity) {
      loadEvents();
    }
  }, [currentCommunity]);

  const loadEvents = async () => {
    if (!currentCommunity) return;
    
    setLoading(true);
    const { data } = await supabase
      .from('events')
      .select(`
        *,
        creator:users(full_name),
        attendees:event_attendees(user_id, status)
      `)
      .eq('community_id', currentCommunity.id)
      .gte('start_time', new Date().toISOString())
      .order('start_time', { ascending: true });
    
    if (data) {
      setEvents(data as Event[]);
    }
    setLoading(false);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !currentCommunity) return;

    await supabase.from('events').insert({
      community_id: currentCommunity.id,
      created_by: user.id,
      title: newEvent.title,
      description: newEvent.description,
      location: newEvent.location,
      event_type: newEvent.event_type,
      start_time: newEvent.start_time,
      end_time: newEvent.end_time,
      max_attendees: newEvent.max_attendees ? parseInt(newEvent.max_attendees) : null,
    } as any);

    setIsCreateOpen(false);
    setNewEvent({
      title: '',
      description: '',
      location: '',
      event_type: 'meetup',
      start_time: '',
      end_time: '',
      max_attendees: '',
    });
    loadEvents();
  };

  const handleRSVP = async (eventId: string, attending: boolean) => {
    if (!user) return;

    if (attending) {
      await supabase.from('event_attendees').insert({
        event_id: eventId,
        user_id: user.id,
        status: 'confirmed',
      } as any);
    } else {
      await supabase
        .from('event_attendees')
        .delete()
        .eq('event_id', eventId)
        .eq('user_id', user.id);
    }

    loadEvents();
  };

  const isAttending = (event: Event) => {
    return event.attendees?.some(a => a.user_id === user?.id);
  };

  if (loading) {
    return <div className="text-center py-8">Cargando eventos...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Eventos</h2>
          <p className="text-muted-foreground">Próximos eventos de la comunidad</p>
        </div>
        {canCreateEvent && (
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Crear evento
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Crear nuevo evento</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreate} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Título</Label>
                  <Input
                    id="title"
                    value={newEvent.title}
                    onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Descripción</Label>
                  <Textarea
                    id="description"
                    value={newEvent.description}
                    onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Ubicación</Label>
                  <Input
                    id="location"
                    value={newEvent.location}
                    onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                    placeholder="Dirección o enlace"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Tipo de evento</Label>
                  <Select
                    value={newEvent.event_type}
                    onValueChange={(v) => setNewEvent({ ...newEvent, event_type: v as any })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="meetup">Encuentro</SelectItem>
                      <SelectItem value="webinar">Webinar</SelectItem>
                      <SelectItem value="workshop">Taller</SelectItem>
                      <SelectItem value="social">Social</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="start">Inicio</Label>
                    <Input
                      id="start"
                      type="datetime-local"
                      value={newEvent.start_time}
                      onChange={(e) => setNewEvent({ ...newEvent, start_time: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="end">Fin</Label>
                    <Input
                      id="end"
                      type="datetime-local"
                      value={newEvent.end_time}
                      onChange={(e) => setNewEvent({ ...newEvent, end_time: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="max">Máximo de asistentes (opcional)</Label>
                  <Input
                    id="max"
                    type="number"
                    value={newEvent.max_attendees}
                    onChange={(e) => setNewEvent({ ...newEvent, max_attendees: e.target.value })}
                  />
                </div>
                <Button type="submit" className="w-full">
                  Crear evento
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {events.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Calendar className="mx-auto h-12 w-12 mb-4 opacity-50" />
          <p>No hay eventos programados</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {events.map((event) => (
            <Card key={event.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{event.title}</CardTitle>
                    <CardDescription>
                      Por {event.creator?.full_name || 'Anónimo'}
                    </CardDescription>
                  </div>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                    {event.event_type}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {event.description || 'Sin descripción'}
                </p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{format(new Date(event.start_time), 'PPP')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>
                      {format(new Date(event.start_time), 'p')} - {format(new Date(event.end_time), 'p')}
                    </span>
                  </div>
                  {event.location && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>
                      {event.attendees_count} asistentes
                      {event.max_attendees && ` / ${event.max_attendees}`}
                    </span>
                  </div>
                </div>

                {user && (
                  <div className="flex gap-2 pt-2">
                    {isAttending(event) ? (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleRSVP(event.id, false)}
                      >
                        <X className="mr-2 h-4 w-4" />
                        Cancelar
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        className="flex-1"
                        onClick={() => handleRSVP(event.id, true)}
                        disabled={event.max_attendees !== null && event.attendees_count >= event.max_attendees}
                      >
                        <Check className="mr-2 h-4 w-4" />
                        Asistiré
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
