import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
  output,
  signal,
} from '@angular/core';
import { interval, timer } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-loading-screen',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './loading-screen.component.html',
  styleUrl: './loading-screen.component.css',
})
export class LoadingScreenComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  protected readonly progress = signal(0);
  protected readonly visible = signal(true);
  protected readonly status = signal('Initializing workspace');
  readonly completed = output<void>();

  private completionScheduled = false;

  private readonly stages = [
    { threshold: 0, label: 'Initializing workspace' },
    { threshold: 24, label: 'Loading components' },
    { threshold: 48, label: 'Preparing interfaces' },
    { threshold: 72, label: 'Connecting the pieces' },
    { threshold: 92, label: 'Almost ready' },
  ];

  ngOnInit(): void {
    interval(58)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        const next = Math.min(100, this.progress() + this.increment(this.progress()));
        this.progress.set(next);
        const stage = [...this.stages].reverse().find((item) => next >= item.threshold);
        if (stage) this.status.set(stage.label);

        if (next === 100 && !this.completionScheduled) {
          this.completionScheduled = true;
          this.status.set('Ready to build something great');
          timer(520)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(() => {
              this.visible.set(false);
              this.completed.emit();
            });
        }
      });
  }

  private increment(current: number): number {
    if (current < 35) return 3;
    if (current < 72) return 2;
    return 1;
  }
}
