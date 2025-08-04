interface PageProps {
  params: {
    slug: string;
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = params;
  return <div className="container mx-auto py-10">tutor id - {slug}</div>;
}
