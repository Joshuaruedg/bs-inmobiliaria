
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-about-bs',
    imports: [RouterLink],
    templateUrl: './about-bs.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './about-bs.component.scss'
})
export class AboutBsComponent {}
