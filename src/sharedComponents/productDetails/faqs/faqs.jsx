import SecondaryHeading from '@/sharedComponents/heading/secondaryHeading';
import FAQs             from '@/sharedComponents/faqs/faqs';

function Faqs({faqs}) {
  const schema  = faqs?.schema;
  const entries = schema?.mainEntity;

  if (!entries?.length) return null;
  
  return (
    <section className={`container`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <SecondaryHeading title={"FAQ's"}/>
        <FAQs faqs={entries}/>
    </section>
  )
}

export default Faqs;