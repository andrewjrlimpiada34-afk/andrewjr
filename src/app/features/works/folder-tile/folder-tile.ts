import { Component, input, output } from '@angular/core';
import { FolderCategory, FolderId } from '../../../core/models/webfolio.models';

@Component({
  selector: 'app-folder-tile',
  standalone: true,
  templateUrl: './folder-tile.html',
  styleUrl: './folder-tile.scss',
})
export class FolderTileComponent {
  readonly folder = input.required<FolderCategory>();
  readonly isOpening = input(false);
  readonly isSiblingFade = input(false);
  readonly isClosingBounce = input(false);

  readonly opened = output<FolderId>();

  protected onOpen(): void {
    this.opened.emit(this.folder().id);
  }
}
