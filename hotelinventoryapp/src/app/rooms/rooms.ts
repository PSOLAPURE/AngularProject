import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Roomlist } from './roomlist/roomlist';
import { rooms, roomsList } from './roominterface';
import { Roomservice } from './service/rooms';
import { Observable } from 'rxjs/internal/Observable';
import { HttpEventType } from '@angular/common/http';


@Component({
  selector: 'app-rooms',
  imports: [CommonModule, Roomlist],
  standalone: true,
  templateUrl: './rooms.html',
  styleUrls: ['./rooms.scss'],
})
export class Rooms implements OnInit {
  rooms$: Observable<roomsList[]>;

  
  constructor(private roomsService: Roomservice) {
    this.rooms$ = this.roomsService.getrooms$;
  }
  totalBytes = 0;
 

  roomsList: roomsList[] = [];
  ngOnInit(): void {
    // this.roomsService.getRooms().subscribe(rooms => {
    //   this.roomsList = rooms;
    // });

    this.roomsService.getPhotos().subscribe(event => {
      switch (event.type) {
        case HttpEventType.Sent:{
          console.log('Request sent');
          break;
        };
        case HttpEventType.ResponseHeader:{
          console.log('Response header received');
          break;
        };
        case HttpEventType.DownloadProgress:{
          this.totalBytes+= event.loaded;
          console.log('Total loaded: ', this.totalBytes);
          break;
        };
        case HttpEventType.Response:{
          console.log('Response received', event.body);
          break;
        };

      };
    });
  }

  stream = new Observable(observer => {
    observer.next('Room 101');
    observer.next('Room 102');
    observer.next('Room 103');
    observer.complete();
  });

  Hotelname = 'Hilton Hotel';
  NumberofRooms = 10

  Hiderooms = false;
  title = "the room list";
  roomsinfo() {
    this.Hiderooms = !this.Hiderooms;
    this.title = "the room list updated";
  };

  rooms: rooms = {
    availableRooms: 10,
    totalRooms: 20,
    remainingRooms: 10
  };




  selectedRoom?: roomsList;

  selectroom(room: roomsList) {
    console.log('Selected Room:', room);
    this.selectedRoom = room;
  };

  Addrooms() {
    const newRoom: roomsList = {
      roomNumber: 104,
      roomType: 'Deluxe',
      amenities: 'WiFi, TV, Mini Bar',
      price: 150,
      photos: 'room104.jpg',
      checkinTime: new Date(),
      checkoutTime: new Date()
    };

    //this.roomsList = [...this.roomsList, newRoom];
    this.roomsService.addroom(newRoom).subscribe(data => {
      this.roomsList = data;
    });
  };

  editRoom() {

    const newRoom: roomsList = {
      roomNumber: 3,
      roomType: 'Deluxe',
      amenities: 'WiFi, TV, Mini Bar',
      price: 150,
      photos: 'room104.jpg',
      checkinTime: new Date(),
      checkoutTime: new Date()
    };
    this.roomsService.updateRoom(newRoom).subscribe(data => {
      this.roomsList = data;
    });
  };


  deleteRooms() {
    this.roomsService.deleteRoom('3').subscribe(data => {
      this.roomsList = data;
    });
  };
  
}

