import { Injectable } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';
import { roomsList } from '../roominterface';
import { HttpClient, HttpRequest } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Roomservice {

  roomlist: roomsList[] | null = [];
getrooms$!: Observable<roomsList[]>;

  constructor(private http: HttpClient) {
   this.getrooms$ = this.http.get<roomsList[]>('/api/rooms').pipe(
      shareReplay(1)
    );

  }

 


  getRooms() {
    return this.http.get<roomsList[]>('/api/rooms');
  }

  addroom(room: roomsList) {
    return this.http.post<roomsList[]>('/api/rooms', room);
  }

  updateRoom(room: roomsList) {
    return this.http.put<roomsList[]>(`/api/rooms/${room.roomNumber}`, room);
  }


  deleteRoom(roomNumber: string) {
    return this.http.delete<roomsList[]>(`/api/rooms/${roomNumber}`);
  }

  getPhotos() {
    const request = new HttpRequest('GET',
      `https://jsonplaceholder.typicode.com/photos`, {
      reportProgress: true,
    });
    return this.http.request(request);
  }

  // roomsList: roomsList[] = [{
  //   roomNumber: 101,
  //   roomType: 'Deluxe',
  //   amenities: 'WiFi, TV, Mini Bar',
  //   price: 150,
  //   photos: 'room101.jpg',
  //   checkinTime: new Date(),
  //   checkoutTime: new Date()
  // }, {
  //   roomNumber: 102,
  //   roomType: 'Standard',
  //   amenities: 'WiFi, TV',
  //   price: 100,
  //   photos: 'room102.jpg',
  //   checkinTime: new Date(),
  //   checkoutTime: new Date()
  // }, {
  //   roomNumber: 103,
  //   roomType: 'Suite',
  //   amenities: 'WiFi, TV, Mini Bar',
  //   price: 200,
  //   photos: 'room103.jpg',
  //   checkinTime: new Date(),
  //   checkoutTime: new Date()
  // }]
}
