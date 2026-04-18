import { Component, signal, ViewChild, ViewContainerRef, AfterViewInit, viewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Rooms } from './rooms/rooms';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, Rooms],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewInit {
  protected readonly title = signal('hotelinventoryapp');

  //role = 'user';


  @ViewChild('user',{read : ViewContainerRef}) vcr!: ViewContainerRef;

  ngAfterViewInit(){
   const componentref = this.vcr.createComponent(Rooms);
    componentref.instance.rooms.availableRooms = 123;
  };

  @ViewChild('name',{static : true}) name!: ElementRef;

  ngOnInit(){
    this.name.nativeElement.innerText = "Welcome to the hotel inventory app";
  }
}
