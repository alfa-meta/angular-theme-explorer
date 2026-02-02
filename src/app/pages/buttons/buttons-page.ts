// /src/app/pages/buttons/buttons-page.ts

import { Component} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';

/**
 * @title Basic buttons
 * 
 */
@Component({
  selector: 'button-overview-example',
  templateUrl: 'buttons-page.html',
  styleUrls: ['buttons-page.scss'],
  standalone: true,
  imports: [MatButtonModule, MatIconModule, MatDividerModule],
})

export class ButtonsPage {}