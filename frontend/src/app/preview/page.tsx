import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { ThemeToggle } from '@/components/theme-toggle';

export default function PreviewPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-8 p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Component preview</h1>
        <ThemeToggle />
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Buttons</h2>
        <div className="flex flex-wrap gap-3">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Input question</h2>
        <div className="space-y-2">
          <Label htmlFor="q-input">Short text answer</Label>
          <Input id="q-input" placeholder="Type your answer" />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Boolean question</h2>
        <RadioGroup defaultValue="true" className="flex gap-6">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="true" id="r-true" />
            <Label htmlFor="r-true">True</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="false" id="r-false" />
            <Label htmlFor="r-false">False</Label>
          </div>
        </RadioGroup>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Checkbox question</h2>
        <div className="space-y-2">
          {['Option A', 'Option B', 'Option C'].map((opt) => (
            <div key={opt} className="flex items-center gap-2">
              <Checkbox id={opt} />
              <Label htmlFor={opt}>{opt}</Label>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Textarea</h2>
        <Textarea placeholder="Quiz description..." />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Card</h2>
        <Card>
          <CardHeader>
            <CardTitle>Sample Quiz</CardTitle>
            <CardDescription>3 questions</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm">
              Card content preview goes here.
            </p>
          </CardContent>
          <CardFooter>
            <Button variant="outline">View</Button>
          </CardFooter>
        </Card>
      </section>
    </div>
  );
}
