import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { FooterComponent } from './shared/footer/footer.component';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, NavbarComponent, FooterComponent],
    changeDetection: ChangeDetectionStrategy.Eager,
    template: `<app-navbar /><main><router-outlet /></main><app-footer />`
})
export class AppComponent {}
