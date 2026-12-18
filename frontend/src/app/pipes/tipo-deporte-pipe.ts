import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'tipoDeporte',
})
export class TipoDeportePipe implements PipeTransform {
  transform(tipo: string): string {
    switch (tipo) {
      case 'futbol':
        return 'Fútbol';
      case 'tenis':
        return 'Tenis';
      default:
        return tipo;
    }
  }
}
