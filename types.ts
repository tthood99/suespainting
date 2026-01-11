
export interface Tribute {
  id: string;
  from: string;
  message: string;
  icon: 'mountain' | 'palette' | 'heart' | 'star';
}

export interface GalleryConfig {
  canvaEmbedId: string;
  mentorName: string;
  mainTheme: string;
}
