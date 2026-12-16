import { Component , inject} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PageTitle } from './core/services/page-title';


@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // arrancarmos el servicio de titulo global
  private pageTitle = inject(PageTitle);

  alert(pageTitle)
}
