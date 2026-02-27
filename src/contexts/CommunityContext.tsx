import React, { createContext, useContext, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from './AuthContext';

interface Community {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  logo_url: string | null;
  logo_public_id: string | null;
  settings: any;
  max_members: number;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

interface Membership {
  id: string;
  community_id: string;
  user_id: string;
  role: 'admin' | 'moderator' | 'member' | 'guest';
  status: 'active' | 'suspended' | 'pending';
  joined_at: string;
  invited_by: string | null;
  last_active: string | null;
  community: Community;
}

interface CommunityContextType {
  currentCommunity: Community | null;
  membership: Membership | null;
  communities: Community[];
  memberships: Membership[];
  loading: boolean;
  setCurrentCommunity: (community: Community | null) => void;
  loadCommunities: () => Promise<void>;
  loadUserMemberships: () => Promise<void>;
  createCommunity: (data: {
    name: string;
    slug: string;
    description?: string;
    logo_url?: string | null;
    logo_public_id?: string | null;
    max_members?: number;
  }) => Promise<{ error: any; community: Community | null }>;
  joinCommunity: (communityId: string) => Promise<{ error: any }>;
  leaveCommunity: (communityId: string) => Promise<{ error: any }>;
}

const CommunityContext = createContext<CommunityContextType | undefined>(undefined);

export function CommunityProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [currentCommunity, setCurrentCommunity] = useState<Community | null>(null);
  const [membership, setMembership] = useState<Membership | null>(null);
  const [communities, setCommunities] = useState<Community[]>([]);
  const [memberships, setMemberships] = useState<Membership[]>([]);
  const [loading, setLoading] = useState(false);

  const loadCommunities = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from('communities')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (data) {
      setCommunities(data as Community[]);
    }
    setLoading(false);
  }, []);

  const loadUserMemberships = useCallback(async () => {
    if (!user) return;
    
    setLoading(true);
    const { data } = await supabase
      .from('memberships')
      .select(`
        *,
        community:communities(*)
      `)
      .eq('user_id', user.id)
      .eq('status', 'active');
    
    if (data) {
      setMemberships(data as Membership[]);
    }
    setLoading(false);
  }, [user]);

  const createCommunity = async (data: {
    name: string;
    slug: string;
    description?: string;
    logo_url?: string | null;
    logo_public_id?: string | null;
    max_members?: number;
  }) => {
    if (!user) return { error: new Error('Not authenticated'), community: null };

    const { data: community, error } = await supabase
      .from('communities')
      .insert({
        ...data,
        max_members: data.max_members || 50,
        created_by: user.id,
      } as any)
      .select()
      .single();

    if (!error && community) {
      // Create admin membership
      await supabase.from('memberships').insert({
        community_id: (community as any).id,
        user_id: user.id,
        role: 'admin',
        status: 'active',
      } as any);
    }

    return { error, community: community as Community | null };
  };

  const joinCommunity = async (communityId: string) => {
    if (!user) return { error: new Error('Not authenticated') };

    const { error } = await supabase.from('memberships').insert({
      community_id: communityId,
      user_id: user.id,
      role: 'member',
      status: 'active',
    } as any);

    if (!error) {
      await loadUserMemberships();
    }

    return { error };
  };

  const leaveCommunity = async (communityId: string) => {
    if (!user) return { error: new Error('Not authenticated') };

    const { error } = await supabase
      .from('memberships')
      .delete()
      .eq('community_id', communityId)
      .eq('user_id', user.id);

    if (!error) {
      await loadUserMemberships();
      if (currentCommunity?.id === communityId) {
        setCurrentCommunity(null);
        setMembership(null);
      }
    }

    return { error };
  };

  // Load membership when current community changes
  React.useEffect(() => {
    if (user && currentCommunity) {
      supabase
        .from('memberships')
        .select('*')
        .eq('community_id', currentCommunity.id)
        .eq('user_id', user.id)
        .single()
        .then(({ data }) => {
          setMembership(data as unknown as Membership);
        });
    }
  }, [user, currentCommunity]);

  return (
    <CommunityContext.Provider
      value={{
        currentCommunity,
        membership,
        communities,
        memberships,
        loading,
        setCurrentCommunity,
        loadCommunities,
        loadUserMemberships,
        createCommunity,
        joinCommunity,
        leaveCommunity,
      }}
    >
      {children}
    </CommunityContext.Provider>
  );
}

export function useCommunity() {
  const context = useContext(CommunityContext);
  if (context === undefined) {
    throw new Error('useCommunity must be used within a CommunityProvider');
  }
  return context;
}
