import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-inversion-inmobiliaria',
    imports: [
        RouterLink
    ],
    templateUrl: './inversion-inmobiliaria.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './inversion-inmobiliaria.component.scss'
})
export class InversionInmobiliariaComponent {}
