import { Component, signal } from '@angular/core';
import { Greeting } from '../components/greeting/greeting';
import { Counter } from '../components/counter/counter';

@Component({
  selector: 'app-home',
  imports: [Greeting, Counter],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  homeMessage = signal("Hello, World!");

  // To see what specific type of keys were pressed!
  keyUpHandler(event: KeyboardEvent) {
    console.log(`A user typed ${event.key} into the input!`);
  }
}
