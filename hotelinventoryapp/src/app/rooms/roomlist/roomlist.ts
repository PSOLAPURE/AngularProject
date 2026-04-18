import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { roomsList } from '../roominterface';

@Component({
  selector: 'app-roomlist',
  imports: [CommonModule],
  templateUrl: './roomlist.html',
  styleUrls: ['./roomlist.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Roomlist implements OnInit {
  constructor() {

  } 
  ngOnInit(): void {};



  
  @Input() rooms: roomsList[] | null= [];

  @Output() selectedRoom = new EventEmitter<roomsList>();

  selectroom(room: roomsList){
    this.selectedRoom.emit(room);
   }

  @Input() title: string = '';
  
  ngOnChanges(changes : SimpleChanges) : void {
    console.log('ngOnChanges called');
    if(changes['title']){
      this.title = changes['title'].currentValue.toUpperCase();
    }
  }
}

