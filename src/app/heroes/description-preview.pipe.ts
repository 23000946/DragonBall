import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'descriptionPreview',
  standalone: false,
})
export class DescriptionPreviewPipe implements PipeTransform {
  transform(value: string | null | undefined, limit: number = 100): string {
    const text = (value ?? '').trim();
    if (text.length <= limit) {
      return text;
    }
    return `${text.slice(0, limit).trimEnd()}…`;
  }
}
