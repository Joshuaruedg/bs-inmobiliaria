import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-guia-compradores',
    imports: [
        RouterLink
    ],
    templateUrl: './guia-compradores.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './guia-compradores.component.scss'
})
export class GuiaCompradoresComponent {}