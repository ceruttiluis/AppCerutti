export interface Dispositivo {
  id: string;
  deviceId: string;
  nome: string;
  tipo: 'energia' | 'climatico' | 'caixa_agua';
  propriedadeId: string;
  tenantId: string;
  ativo: boolean;
  parametros: Record<string, number>;
}

export function dispositivoFromRow(row: any): Dispositivo {
  return {
    id: row.id,
    deviceId: row.device_id,
    nome: row.nome,
    tipo: row.tipo,
    propriedadeId: row.propriedade_id,
    tenantId: row.tenant_id,
    ativo: row.ativo ?? true,
    parametros: row.parametros ?? {},
  };
}
