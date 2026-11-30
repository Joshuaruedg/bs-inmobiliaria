import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-vivir-puebla',
    imports: [
        RouterLink
    ],
    templateUrl: './vivir-puebla.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './vivir-puebla.component.scss'
})
export class VivirPueblaComponent {}