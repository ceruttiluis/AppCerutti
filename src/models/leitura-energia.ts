export interface LeituraEnergia {
  id: number;
  deviceId: string;
  correnteA: number;
  potenciaW: number;
  consumoKwh: number;
  dataHora: Date;
}

export function leituraEnergiaFromRow(row: any): LeituraEnergia {
  return {
    id: row.id,
    deviceId: row.device_id,
    correnteA: Number(row.corrente_a),
    potenciaW: Number(row.potencia_w ?? 0),
    consumoKwh: Number(row.consumo_kwh ?? 0),
    dataHora: new Date(row.data_hora),
  };
}

export const motorLigado = (l: LeituraEnergia) => l.correnteA > 1;
