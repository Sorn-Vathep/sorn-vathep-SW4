import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
// import {platformBrowserDynamic} from "@angular/platform-browser-dynamic";
// import {AppModule} from "./app.module";

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
