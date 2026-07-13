import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Profile } from './profile/profile';
import { Events } from "./events/events";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Profile, Events],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Angular-Practice');
}
