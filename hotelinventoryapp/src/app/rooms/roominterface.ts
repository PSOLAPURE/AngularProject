export interface rooms{
    availableRooms: number;
    totalRooms: number;
    remainingRooms: number;
};

export interface roomsList{
    roomNumber: number;
    roomType: string;
    amenities: string;
    price: number;
    photos: string;
    checkinTime: Date;
    checkoutTime: Date;
}