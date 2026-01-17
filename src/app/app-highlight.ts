import { Directive, ElementRef, Input } from '@angular/core';

@Directive({
  selector: '[appAppHighlight]'
})
export class AppHighlight {

   @Input('appAppHighlight') highlightColor: string = 'yellow';
  constructor(private _el:ElementRef) { 
   this._el.nativeElement.style.backgroundColor = this.highlightColor; 
  }

}
