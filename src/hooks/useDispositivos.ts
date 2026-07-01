import { useState, useEffect } from 'react';
import { supabase } from '@/services/supabase';
import { Dispositivo, dispositivoFromRow } from '@/models/dispositivo';

// Cache em memória — carrega 1x por sessão
let cache: Dispositivo[] | null = null;

export function useDispositivos(tipo?: Dispositivo['tipo']) {
  const [dispositivos, setDispositivos] = useState<Dispositivo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function carregar() {
      try {
        if (cache) {
          const filtrado = tipo ? cache.filter((d) => d.tipo === tipo) : cache;
          setDispositivos(filtrado);
          setLoading(false);
          return;
        }

        const { data, error } = await supabase
          .from('dispositivos')
          .select('*')
          .eq('ativo', true)
          .order('nome');

        if (error) throw error;

        cache = data.map(dispositivoFromRow);
        const filtrado = tipo ? cache.filter((d) => d.tipo === tipo) : cache;
        setDispositivos(filtrado);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }

    carregar();
  }, [tipo]);

  return { dispositivos, loading, error };
}
