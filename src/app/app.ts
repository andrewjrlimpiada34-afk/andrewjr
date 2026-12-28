import { Component } from '@angular/core';
import { AboutComponent } from './features/about/about';
import { ContactComponent } from './features/contact/contact';
import { HeroComponent } from './features/hero/hero';
import { ProcessComponent } from './features/process/process';
import { WorksComponent } from './features/works/works';
import { FooterComponent } from './layout/footer/footer';
import { HeaderComponent } from './layout/header/header';
import { MobileDockComponent } from './layout/mobile-dock/mobile-dock';
import { SnackbarComponent } from './shared/components/snackbar/snackbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    WorksComponent,
    ProcessComponent,
    ContactComponent,
    FooterComponent,
    MobileDockComponent,
    SnackbarComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
