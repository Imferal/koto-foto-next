import PhotoModal from '@/app/components/PhotoModal/PhotoModal';
import { getCatById } from '@/api/catsApi';

interface ModalPhotoPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ModalPhotoPage({ params }: ModalPhotoPageProps) {
  const { id } = await params;
  const cat = await getCatById(id);

  return <PhotoModal cat={cat} />;
}