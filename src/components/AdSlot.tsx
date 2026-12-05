interface AdSlotProps {
  slotName: string;
  className?: string;
}

export default function AdSlot({ slotName, className = '' }: AdSlotProps) {
  return (
    <aside aria-label="Advertisement" className={`adsense-slot my-4 px-3 text-center ${className}`}>
      <div>
        <small className="d-block opacity-75">Advertisement Space • {slotName}</small>
      </div>
    </aside>
  );
}
