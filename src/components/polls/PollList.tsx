import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import { useCommunity } from '@/contexts/CommunityContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, BarChart3, X } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface PollOption {
  id: string;
  poll_id: string;
  option_text: string;
  votes_count: number;
  order: number;
  voted?: boolean;
}

interface Poll {
  id: string;
  community_id: string;
  created_by: string;
  question: string;
  is_multiple_choice: boolean;
  is_anonymous: boolean;
  start_date: string;
  end_date: string | null;
  total_votes: number;
  created_at: string;
  creator?: { full_name: string };
  options?: PollOption[];
  hasVoted?: boolean;
}

export function PollList() {
  const { user } = useAuth();
  const { currentCommunity, membership } = useCommunity();
  const [polls, setPolls] = useState<Poll[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newPoll, setNewPoll] = useState({
    question: '',
    is_multiple_choice: false,
    is_anonymous: false,
    end_date: '',
    options: ['', ''],
  });

  const canCreatePoll = membership?.role === 'admin' || membership?.role === 'moderator';

  useEffect(() => {
    if (currentCommunity) {
      loadPolls();
    }
  }, [currentCommunity]);

  const loadPolls = async () => {
    if (!currentCommunity || !user) return;
    
    setLoading(true);
    const { data: pollsData } = await supabase
      .from('polls')
      .select(`
        *,
        creator:users(full_name)
      `)
      .eq('community_id', currentCommunity.id)
      .order('created_at', { ascending: false });
    
    if (pollsData) {
      // Load options and votes for each poll
      const pollsWithDetails: Poll[] = await Promise.all(
        pollsData.map(async (poll: any) => {
          const { data: optionsData } = await supabase
            .from('poll_options')
            .select('*')
            .eq('poll_id', poll.id)
            .order('order', { ascending: true });
          
          const { data: votesData } = await supabase
            .from('poll_votes')
            .select('*')
            .eq('poll_id', poll.id)
            .eq('user_id', user.id);
          
          const hasVoted = (votesData?.length || 0) > 0;
          
          const optionsWithVotes = (optionsData || []).map((opt: any) => ({
            ...opt,
            voted: votesData?.some((v: any) => v.option_id === opt.id),
          }));
          
          return {
            ...poll,
            options: optionsWithVotes,
            hasVoted,
          };
        })
      );
      
      setPolls(pollsWithDetails);
    }
    setLoading(false);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !currentCommunity) return;

    const validOptions = newPoll.options.filter((o) => o.trim() !== '');
    if (validOptions.length < 2) return;

    const { data: poll } = await supabase
      .from('polls')
      .insert({
        community_id: currentCommunity.id,
        created_by: user.id,
        question: newPoll.question,
        is_multiple_choice: newPoll.is_multiple_choice,
        is_anonymous: newPoll.is_anonymous,
        end_date: newPoll.end_date || null,
      } as any)
      .select()
      .single();

    if (poll) {
      const pollOptionsData = validOptions.map((text, idx) => ({
        poll_id: (poll as any).id,
        option_text: text,
        order: idx,
      }));
      await supabase.from('poll_options').insert(pollOptionsData as any);

      setIsCreateOpen(false);
      setNewPoll({
        question: '',
        is_multiple_choice: false,
        is_anonymous: false,
        end_date: '',
        options: ['', ''],
      });
      loadPolls();
    }
  };

  const handleVote = async (pollId: string, optionId: string) => {
    if (!user) return;

    await supabase.from('poll_votes').insert({
      poll_id: pollId,
      option_id: optionId,
      user_id: user.id,
    } as any);

    // Update vote count
    await (supabase as any).rpc('increment_poll_votes', { option_id: optionId });

    loadPolls();
  };

  const addOption = () => {
    setNewPoll({ ...newPoll, options: [...newPoll.options, ''] });
  };

  const removeOption = (idx: number) => {
    setNewPoll({
      ...newPoll,
      options: newPoll.options.filter((_, i) => i !== idx),
    });
  };

  const updateOption = (idx: number, value: string) => {
    const newOptions = [...newPoll.options];
    newOptions[idx] = value;
    setNewPoll({ ...newPoll, options: newOptions });
  };

  if (loading) {
    return <div className="text-center py-8">Cargando encuestas...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Encuestas</h2>
          <p className="text-muted-foreground">Vota y participa en decisiones</p>
        </div>
        {canCreatePoll && (
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Nueva encuesta
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Crear encuesta</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreate} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="question">Pregunta</Label>
                  <Input
                    id="question"
                    value={newPoll.question}
                    onChange={(e) => setNewPoll({ ...newPoll, question: e.target.value })}
                    placeholder="¿Qué opinas sobre...?"
                    required
                  />
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="multiple"
                      checked={newPoll.is_multiple_choice}
                      onCheckedChange={(c) => setNewPoll({ ...newPoll, is_multiple_choice: c as boolean })}
                    />
                    <Label htmlFor="multiple" className="text-sm cursor-pointer">
                      Múltiple opción
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="anonymous"
                      checked={newPoll.is_anonymous}
                      onCheckedChange={(c) => setNewPoll({ ...newPoll, is_anonymous: c as boolean })}
                    />
                    <Label htmlFor="anonymous" className="text-sm cursor-pointer">
                      Anónima
                    </Label>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="end">Fecha de cierre (opcional)</Label>
                  <Input
                    id="end"
                    type="datetime-local"
                    value={newPoll.end_date}
                    onChange={(e) => setNewPoll({ ...newPoll, end_date: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Opciones</Label>
                  {newPoll.options.map((option, idx) => (
                    <div key={idx} className="flex gap-2">
                      <Input
                        value={option}
                        onChange={(e) => updateOption(idx, e.target.value)}
                        placeholder={`Opción ${idx + 1}`}
                        required
                      />
                      {newPoll.options.length > 2 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeOption(idx)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button type="button" variant="outline" size="sm" onClick={addOption}>
                    <Plus className="mr-2 h-4 w-4" />
                    Agregar opción
                  </Button>
                </div>

                <Button type="submit" className="w-full">
                  Crear encuesta
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {polls.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <BarChart3 className="mx-auto h-12 w-12 mb-4 opacity-50" />
          <p>No hay encuestas activas</p>
        </div>
      ) : (
        <div className="space-y-4">
          {polls.map((poll) => (
            <Card key={poll.id}>
              <CardHeader>
                <CardTitle className="text-lg">{poll.question}</CardTitle>
                <CardDescription>
                  Por {poll.creator?.full_name || 'Anónimo'} · {poll.total_votes} votos
                  {poll.is_anonymous && ' · Anónima'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {poll.options?.map((option) => {
                    const percentage = poll.total_votes > 0
                      ? Math.round((option.votes_count / poll.total_votes) * 100)
                      : 0;
                    
                    return (
                      <div key={option.id} className="space-y-1">
                        {poll.hasVoted ? (
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-sm">
                              <span>{option.option_text}</span>
                              <span className="text-muted-foreground">
                                {option.votes_count} ({percentage}%)
                              </span>
                            </div>
                            <Progress value={percentage} className="h-2" />
                          </div>
                        ) : (
                          <Button
                            variant="outline"
                            className="w-full justify-start"
                            onClick={() => handleVote(poll.id, option.id)}
                          >
                            {option.option_text}
                          </Button>
                        )}
                      </div>
                    );
                  })}
                </div>
                {poll.hasVoted && (
                  <p className="text-sm text-muted-foreground mt-4 text-center">
                    Ya has votado en esta encuesta
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
