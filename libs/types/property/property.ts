export interface Property {
  _id: string;
  propertyTitle: string;
  propertyDesc?: string;
  propertyAddress: string;
  propertyImages: string[];
  propertyPrice: number;
  propertyBeds: number;
  propertyRooms: number;
  propertySquare: number;
  propertyViews: number;
  propertyLikes: number;
  propertyRank: number;
  propertyRent: boolean;
  propertyBarter: boolean;
  meLiked?: { myFavorite: boolean }[];
}
