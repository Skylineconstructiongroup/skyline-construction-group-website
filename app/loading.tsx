import { Logo } from '@/components/ui/Logo';

export default function Loading() {
  return (
    <div className="grid min-h-screen place-items-center bg-void">
      <div className="flex flex-col items-center gap-6">
        <Logo priority className="h-20 w-auto animate-pulse" />
        <div className="h-px w-40 overflow-hidden bg-concrete">
          <div className="h-full w-1/3 animate-marquee bg-chalk" />
        </div>
      </div>
    </div>
  );
}
