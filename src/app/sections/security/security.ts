import { Component, signal } from '@angular/core';
import { Status, certifications, ctfPlatforms, roadmap, securityLog, securitySkills } from '../../data';
import { RevealDirective } from '../../shared/reveal.directive';
import { InViewDirective } from '../../shared/in-view.directive';
import { Icon } from '../../shared/icon';
import { IconName } from '../../shared/icons';

/** Everything shown here comes from data.ts (section 7): update it there. */
@Component({ selector: 'app-security', templateUrl: './security.html', imports: [Icon, RevealDirective, InViewDirective] })
export class Security {
  readonly skills = securitySkills;
  readonly roadmap = roadmap;
  readonly certifications = certifications;
  readonly platforms = ctfPlatforms;
  readonly log = securityLog;
  readonly visible = signal(false);

  readonly overall = Math.round(roadmap.reduce((sum, s) => sum + s.progress, 0) / roadmap.length);
  readonly doneCount = roadmap.filter((s) => s.status === 'done').length;

  readonly statusInfo: Record<Status, { label: string; icon: IconName; css: string }> = {
    done: { label: 'Terminé', icon: 'circle-check', css: 'bg-ok/15 text-ok ring-1 ring-ok/40' },
    progress: { label: 'En cours', icon: 'clock', css: 'bg-warn/15 text-warn ring-1 ring-warn/40' },
    todo: { label: 'À venir', icon: 'circle-dashed', css: 'bg-white/5 text-slate-400 ring-1 ring-white/15' },
  };
}
