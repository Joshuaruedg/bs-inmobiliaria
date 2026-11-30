import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-zonas-destacadas',
    imports: [
        RouterLink
    ],
    templateUrl: './zonas-destacadas.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './zonas-destacadas.component.scss'
})
export class ZonasDestacadasComponent {}