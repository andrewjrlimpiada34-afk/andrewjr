import { Component, computed, input, output } from '@angular/core';
import { ProjectItem } from '../../../core/models/webfolio.models';
import { RippleDirective } from '../../../shared/directives/ripple.directive';

const ROTATIONS = ['-2deg', '1deg', '2deg'] as const;

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [RippleDirective],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
})
export class ProjectCardComponent {
  readonly project = input.required<ProjectItem>();
  readonly index = input(0);
  readonly tucking = input(false);

  readonly selected = output<ProjectItem>();

  protected readonly emergeDelay = computed(() => `${this.index() * 70}ms`);
  protected readonly emergeRot = computed(() => ROTATIONS[this.index() % ROTATIONS.length]);
}
