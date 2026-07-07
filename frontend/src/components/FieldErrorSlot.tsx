import { FieldError } from '@/components/ui/field';

type Props = React.ComponentProps<typeof FieldError>;

export function FieldErrorSlot(props: Props) {
  return (
    <div className="min-h-5">
      <FieldError {...props} />
    </div>
  );
}
