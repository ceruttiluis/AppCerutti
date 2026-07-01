import { Dispositivo } from './dispositivo';

export interface LeituraCaixaAgua {
  id: number;
  deviceId: string;
  distanciaCm: number;
  dataHora: Date;
  nivelPercent: number;
  litrosAtuais: number | null;
  capacidadeLitros: number | null;
}

export function calcularNivel(distancia: number, disp: Dispositivo) {
  const alturaTotal = disp.parametros.altura_total_cm ?? 200;
  const distMin = disp.parametros.distancia_minima_cm ?? 30;
  const diametro = disp.parametros.diametro_cm ?? null;

  const alturaMaxAgua = alturaTotal - distMin;
  const alturaAtual = Math.max(0, alturaTotal - distancia);
  const nivel = Math.min(100, Math.max(0, (alturaAtual / alturaMaxAgua) * 100));

  let litros: number | null = null;
  let capacidade: number | null = null;
  if (diametro) {
    const raio = diametro / 2;
    capacidade = Math.PI * raio * raio * alturaMaxAgua / 1000;
    litros = Math.PI * raio * raio * alturaAtual / 1000;
  }

  return { nivel: Math.round(nivel * 10) / 10, litros, capacidade };
}

export function leituraCaixaAguaFromRow(row: any, dispositivo?: Dispositivo): LeituraCaixaAgua {
  const distancia = Number(row.distancia_cm);
  const calc = dispositivo ? calcularNivel(distancia, dispositivo) : null;

  return {
    id: row.id,
    deviceId: row.device_id,
    distanciaCm: distancia,
    dataHora: new Date(row.data_hora),
    nivelPercent: calc?.nivel ?? 0,
    litrosAtuais: calc?.litros ?? null,
    capacidadeLitros: calc?.capacidade ?? null,
  };
}
