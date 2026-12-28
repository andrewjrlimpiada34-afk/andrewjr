import { Injectable, signal } from '@angular/core';
import { InquiryPrefill } from '../models/webfolio.models';

@Injectable({ providedIn: 'root' })
export class InquiryService {
  private readonly prefillState = signal<InquiryPrefill | null>(null);
  readonly prefill = this.prefillState.asReadonly();

  requestPrefill(prefill: InquiryPrefill): void {
    this.prefillState.set({ ...prefill });
  }
}
