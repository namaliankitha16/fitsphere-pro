import { useState, useEffect } from 'react';
import { supabase, apiGet, apiPost } from './client';
import type {
  Branch, Registration, ContactMessage, Payment,
} from './types';

// ===== Content fetching (GET) =====

export function useContent<T>(
  endpoint: string,
  supabaseTable: string,
  fallbackData: T[]
): { data: T[]; loading: boolean; error: string | null } {
  const [data, setData] = useState<T[]>(fallbackData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const fetch = async () => {
      try {
        const result = await apiGet<T[]>(endpoint, async () => {
          const { data: sbData, error: sbError } = await supabase
            .from(supabaseTable)
            .select('*')
            .order('id', { ascending: true });
          if (sbError) throw sbError;
          return (sbData || []) as T[];
        });
        if (!cancelled && result.length > 0) {
          setData(result);
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetch();
    return () => { cancelled = true; };
  }, [endpoint, supabaseTable]);

  return { data, loading, error };
}

// ===== Form submissions (POST) =====

export async function submitRegistration(data: Omit<Registration, 'id' | 'status' | 'created_at'>) {
  return apiPost<Registration>('register', data, async () => {
    const { data: result, error } = await supabase
      .from('registrations')
      .insert({ ...data, status: 'pending' })
      .select()
      .single();
    if (error) throw error;
    return result as Registration;
  });
}

export async function submitContact(data: Omit<ContactMessage, 'id' | 'created_at'>) {
  return apiPost<ContactMessage>('contact', data, async () => {
    const { data: result, error } = await supabase
      .from('contact_messages')
      .insert(data)
      .select()
      .single();
    if (error) throw error;
    return result as ContactMessage;
  });
}

export async function submitNewsletter(email: string) {
  return apiPost('newsletter', { email }, async () => {
    const { data: result, error } = await supabase
      .from('newsletter_subscriptions')
      .insert({ email })
      .select()
      .single();
    if (error) {
      if (error.code === '23505') return { message: 'Already subscribed' };
      throw error;
    }
    return result;
  });
}

export async function submitPayment(data: Omit<Payment, 'id' | 'status' | 'created_at' | 'transaction_id'>) {
  return apiPost<Payment>('payment', data, async () => {
    const transactionId = 'FSP-' + Date.now().toString(36).toUpperCase().slice(-8);
    const { data: result, error } = await supabase
      .from('payments')
      .insert({ ...data, status: 'completed', transaction_id: transactionId })
      .select()
      .single();
    if (error) throw error;
    return result as Payment;
  });
}

// ===== Single branch fetch =====

export async function fetchBranch(id: string): Promise<Branch | null> {
  return apiGet<Branch>(`branches/${id}`, async () => {
    const { data, error } = await supabase
      .from('branches')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data as Branch;
  });
}
