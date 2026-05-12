type CircularGalleryItem = {
  image: string;
  text: string;
};

type CircularGalleryProps = {
  items?: CircularGalleryItem[];
  bend?: number;
  textColor?: string;
  borderRadius?: number;
  scrollSpeed?: number;
  scrollEase?: number;
};

declare function CircularGallery(props: CircularGalleryProps): JSX.Element;

export default CircularGallery;
