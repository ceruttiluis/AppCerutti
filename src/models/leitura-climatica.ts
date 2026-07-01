export interface LeituraClimatica {
  id: number;
  deviceId: string;
  temperatura: number;
  umidade: number;
  dataHora: Date;
}

export function leituraClimaticaFromRow(row: any): LeituraClimatica {
  return {
    id: row.id,
    deviceId: row.device_id,
    temperatura: Number(row.temperatura),
    umidade: Number(row.umidade),
    dataHora: new Date(row.data_hora),
  };
}
