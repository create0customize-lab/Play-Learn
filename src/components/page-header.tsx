import { cn } from '@/lib/utils';

type PageHeaderProps = {
  title: string;
  description: string;
  className?: string;
};

export function PageHeader({ title, description, className }: PageHeaderProps) {
  return (
    <div className={cn('text-center mb-12', className)}>
      <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">{title}</h1>
      <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl/relaxed">{description}</p>
    </div>
  );
}
