
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortDescription',
  standalone: false
})
export class ShortDescriptionPipe implements PipeTransform {

  transform(description: string | null, limit: number = 100): string {

    if (!description) {
      return 'Description not available';
    }

    const plainText = description.replace(/<[^>]*>/g, '').trim();

    if (plainText.length <= limit) {
      return plainText;
    }

    return plainText.substring(0, limit) + '...';

  }

}
