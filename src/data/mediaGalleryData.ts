import image01 from '../../videos/viber_image_2026-08-01_21-38-03-199.jpg';
import image02 from '../../videos/viber_image_2026-08-01_21-38-03-337.jpg';
import image03 from '../../videos/viber_image_2026-08-01_21-38-03-409.jpg';
import image04 from '../../videos/viber_image_2026-08-01_21-38-03-637.jpg';
import image05 from '../../videos/viber_image_2026-08-01_21-38-03-711.jpg';
import image06 from '../../videos/viber_image_2026-08-01_21-38-03-764.jpg';
import image07 from '../../videos/viber_image_2026-08-01_21-38-03-832.jpg';
import image08 from '../../videos/viber_image_2026-08-01_21-38-03-893.jpg';
import image09 from '../../videos/viber_image_2026-08-01_21-38-03-965.jpg';
import image10 from '../../videos/viber_image_2026-08-01_21-38-04-055.jpg';
import image11 from '../../videos/viber_image_2026-08-01_21-38-05-096.jpg';
import image12 from '../../videos/viber_image_2026-08-01_21-38-04-114.jpg';
import image13 from '../../videos/viber_image_2026-08-01_21-38-04-184.jpg';
import image14 from '../../videos/viber_image_2026-08-01_21-38-04-241.jpg';
import image15 from '../../videos/viber_image_2026-08-01_21-38-04-312.jpg';
import image16 from '../../videos/viber_image_2026-08-01_21-38-04-361.jpg';
import image17 from '../../videos/viber_image_2026-08-01_21-38-04-492.jpg';
import image18 from '../../videos/viber_image_2026-08-01_21-38-04-548.jpg';
import image19 from '../../videos/viber_image_2026-08-01_21-38-04-634.jpg';
import image20 from '../../videos/viber_image_2026-08-01_21-38-04-696.jpg';
import image21 from '../../videos/viber_image_2026-08-01_21-38-04-750.jpg';
import image22 from '../../videos/viber_image_2026-08-01_21-38-04-827.jpg';
import image23 from '../../videos/viber_image_2026-08-01_21-38-04-916.jpg';
import image24 from '../../videos/viber_image_2026-08-01_21-38-05-036.jpg';
import image25 from '../../videos/viber_image_2026-08-01_21-38-05-096.jpg';
import image26 from '../../videos/viber_image_2026-08-01_21-38-05-153.jpg';
import video from '../../videos/0-02-05-1dfc182105f522162b18dfb7b699cb5a18a3580008c01747642d978dcd361c69_e317a597bef9afb2.mp4';

export type GalleryMediaType = 'image' | 'video';

export interface GalleryMediaItem {
  id: string;
  type: GalleryMediaType;
  src: string;
  alt: string;
  title: string;
  keywords: string[];
  orientation: 'portrait' | 'landscape';
}

const imageSources = [
  image01, image02, image03, image04, image05, image06, image07, image08, image09,
  image10, image11, image12, image13, image14, image15, image16, image17, image18,
  image19, image20, image21, image22, image23, image24, image25, image26,
];

export const MEDIA_GALLERY: GalleryMediaItem[] = [
  ...imageSources.map((src, index) => ({
    id: `object-${String(index + 1).padStart(2, '0')}`,
    type: 'image' as const,
    src,
    alt: `Реализиран покривен обект ${index + 1}`,
    title: `Обект ${String(index + 1).padStart(2, '0')}`,
    keywords: ['покрив', 'ремонт', 'строителство', 'Стара Загора'],
    orientation: index % 2 === 0 ? 'portrait' as const : 'landscape' as const,
  })),
  {
    id: 'object-video',
    type: 'video',
    src: video,
    alt: 'Видео от реализиран покривен обект',
    title: 'Видео от обект',
    keywords: ['видео', 'покрив', 'ремонт', 'обект', 'Стара Загора'],
    orientation: 'landscape',
  },
];
