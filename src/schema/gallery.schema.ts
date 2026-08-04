export type TPhotoGallery = {
  id: number;
  folder_name: string;
  images: TPhoto[];
  created_at: string;
};

export type TPhoto = {
  id: number;
  url: string;
  created_at: string;
};
