import Image from 'next/image'

type Subject = 'knowledge' | 'capacity' | 'industrian'

export default function AssemblyArt({ subject }: { subject: Subject }) {
  const extension = subject === 'knowledge' ? 'svg' : 'webp'
  return (
    <div className={`assembly-art art-${subject}`} aria-hidden="true">
      <div className="drawing-field" />
      <div className="assembly-model">
        {(['base', 'front'] as const).map(layer => (
          <div key={layer} className={`model-layer model-${layer}`}>
            <Image src={`/models/${subject}-${layer}.${extension}`} alt="" width={1040} height={710}
              unoptimized={subject === 'knowledge'} />
          </div>
        ))}
      </div>
    </div>
  )
}
