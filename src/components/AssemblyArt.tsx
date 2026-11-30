import Image from 'next/image'

type Subject = 'assembly' | 'capacity' | 'industrian'

export default function AssemblyArt({ subject }: { subject: Subject }) {
  const priority = subject === 'assembly'
  return (
    <div className={`assembly-art art-${subject}`} aria-hidden="true">
      <div className="drawing-field" />
      <div className="assembly-model">
        {(['base', 'front'] as const).map(layer => (
          <div key={layer} className={`model-layer model-${layer}`}>
            <Image src={`/models/${subject}-${layer}.webp`} alt="" width={1040} height={710}
              priority={priority} />
          </div>
        ))}
      </div>
    </div>
  )
}
