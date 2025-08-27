import { Directive, Input, OnChanges, inject } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[disabledControl]',
})
export class DisabledControlDirective implements OnChanges {
  private readonly ngControl = inject(NgControl, { optional: true });

  @Input() disabledControl = false;

  ngOnChanges(): void {
    if (this.disabledControl) {
      this.ngControl?.control?.disable();
    } else {
      this.ngControl?.control?.enable();
    }
  }
}
