import PageLayout from '../components/PageLayout/PageLayout'

export default function DocumentPage({ title }: { title: string }) {
  return (
    <PageLayout variant="catalog" longTitle title={title}>
      <p>Документ пока недоступен.</p>
    </PageLayout>
  )
}
