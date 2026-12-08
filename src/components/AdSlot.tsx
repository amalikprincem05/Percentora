interface AdSlotProps {
  slotName: string;
  slotId?: string;
  className?: string;
}

export default function AdSlot({ slotName, slotId, className = '' }: AdSlotProps) {
  const publisherId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '';
  const isConfigured =
    publisherId.startsWith('ca-pub-') &&
    publisherId !== 'ca-pub-0000000000000000' &&
    Boolean(slotId);

  if (!isConfigured) {
    return null;
  }

  return (
    <aside aria-label={slotName} className={`my-3 text-center ${className}`}>
      <ins
        className="adsbygoogle d-block"
        data-ad-client={publisherId}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
