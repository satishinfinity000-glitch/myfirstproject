import { Component, signal,OnInit,Inject, PLATFORM_ID, Renderer2, ElementRef, input  } from '@angular/core';
import { defer, from, fromEvent, interval, map, Observable, of, switchMap, timer } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';


@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('my-pro');



  constructor( private renderer: Renderer2,
  private el: ElementRef) {}

   ngOnInit(): void {
    // let observer = new Observable(observerable => {
    //   observerable.next(1);
    //   observerable.next(2);
    //   observerable.next(3);
    //   observerable.complete();
    // })

    // observer.subscribe((res:any) => {
    //   console.log('res',res)
    // })

    // of(1,2,3).subscribe((res:any) => {
    //   console.log('res',res)
    // })

    // from([10,20,30]).subscribe((res:any) => {
    //   console.log('res',res)
    // })
    // const button = this.el.nativeElement.querySelector('#btn');
    // fromEvent(button!,'click').subscribe((res:any) => {
    //   console.log('button clicked')
    // })

    // interval(1000).subscribe((res:any) => {
    //   console.log('res',res)
    // })

    // timer(1000).subscribe((res:any) => {
    //   console.log('res',res)
    // })
    //  const time = new Date().toLocaleTimeString();

    //  const obs$ = of(time);

//      obs$.subscribe(v => console.log('AA:', v));
//      obs$.subscribe(v => console.log('BA:', v));

// const obs$1 = defer(() => of(new Date().toLocaleTimeString()));

// obs$1.subscribe(v => console.log('CA:', v));
// obs$1.subscribe(v => console.log('DA:', v));
// of(1,2,3).pipe(map(x => x * 10)).subscribe((res:any) => {
//   console.log('res',res)
// })
// let input = document.getElementById('#my')
// fromEvent(input!,'keyup').pipe(switchMap(() => ))

}

  onClick() {
    console.log('clicked')
  }

}