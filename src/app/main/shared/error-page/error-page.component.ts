import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
     selector: 'app-error-page',
     standalone: false,
     templateUrl: './error-page.component.html',
     styleUrl: './error-page.component.scss'
})
export class ErrorPageComponent implements OnInit {
     constructor(
          private _location: Location
     ) { }
     ngOnInit(): void {

     }

     public anime = ({
          targets: '.row svg',
          translateY: 10,
          autoplay: true,
          loop: true,
          easing: 'easeInOutSine',
          direction: 'alternate',
          translateX: 10,
          scale: [{ value: 1 }, { value: 1.4 }, { value: 1, delay: 250 }],
          rotateY: { value: '+=180', delay: 200 },
     })

     public goBack(){
          history.back();
     }

}
