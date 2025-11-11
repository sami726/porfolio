import * as React from 'react';
import { Badge } from '@/components/ui/badge';

export function SkillTag({ label }: { label: string }) {
  return <Badge variant="outline">{label}</Badge>;
}


