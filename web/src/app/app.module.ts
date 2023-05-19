import {BrowserModule} from '@angular/platform-browser';
import {NgModule} from '@angular/core';
import {AppRoutingModule} from './app-routing.module';
import {AppComponent} from './app.component';
import {HttpClientModule} from '@angular/common/http';
import {ApiDemoModule} from '../api/api.demo.module';
import {LayoutModule} from './part/layout/layout.module';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import { TestItemIndexComponent } from './test-item/test-item-index/test-item-index.component';




@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    // Demo环境使用ApiDemoModule
    ApiDemoModule,
    AppRoutingModule,
    BrowserModule,
    HttpClientModule,
    LayoutModule,
    BrowserAnimationsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
}
