import { Component, signal } from '@angular/core';

import { Highlight } from "./highlight";

@Component({
  selector: 'app-root',
  imports: [ Highlight],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

}
