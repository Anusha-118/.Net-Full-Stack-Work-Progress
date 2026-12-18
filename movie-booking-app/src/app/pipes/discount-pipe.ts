
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount',
  standalone: false,
})
export class DiscountPipe implements PipeTransform {

  transform(price: number, discount: number): number {
    return price - (price * discount / 100);
  }

}

