interface PhotoPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PhotoPage({ params }: PhotoPageProps) {
  const { id } = await params;

  return (
    <>
      <h1>Фото {id}</h1>
    </>
  );
}