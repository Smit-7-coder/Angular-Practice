import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  clickMe() {
    alert("Hello World")

  }
  count = 0;
  counter(action: String) {
    if (action == "plus") {
      this.count++;
    }
    else {
      this.count > 0 && this.count--;
    }
  }

}
