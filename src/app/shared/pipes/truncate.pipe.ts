import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'truncate', standalone: true })
export class TruncatePipe implements PipeTransform {
  transform(value: string | null | undefined, limit = 120, suffix = '…') {
    const v = value ?? '';
    return v.length > limit ? v.slice(0, limit) + suffix : v;
  }
}

