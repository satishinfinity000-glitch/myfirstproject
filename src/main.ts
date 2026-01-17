import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { provideStore } from '@ngrx/store';



bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

  bootstrapApplication(App, {
  providers: [

  ]
});
