import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from '../example/app.component';

bootstrapApplication(AppComponent, {
  providers: []
}).catch(err => console.error(err));
