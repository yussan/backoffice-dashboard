import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastViewport } from './shared/components/toast/toast-viewport';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastViewport],
  templateUrl: './app.html',
})
export class App {}
