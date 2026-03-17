import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { ProductComponent } from './product/product.component';
import { BlogComponent } from './blog/blog.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { BedroomComponent } from './bedroom/bedroom.component';
import { LivingroomComponent } from './livingroom/livingroom.component';
import { RideauComponent } from './rideau/rideau.component';
import { ChaiseComponent } from './chaise/chaise.component';
import { LitComponent } from './lit/lit.component';
import { CanapeComponent } from './canape/canape.component';
import { RangementComponent } from './rangement/rangement.component';
import { ChambreAmiComponent } from './chambre-ami/chambre-ami.component';
import { ChambreEnfantComponent } from './chambre-enfant/chambre-enfant.component';
import { TerrasseComponent } from './terrasse/terrasse.component';
import { ChambreParentalComponent } from './chambre-parental/chambre-parental.component';
import { ChambreAdolescentComponent } from './chambre-adolescent/chambre-adolescent.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ProductComponent,
    BlogComponent,
    AboutComponent,
    ContactComponent,
    BedroomComponent,
    LivingroomComponent,
    RideauComponent,
    ChaiseComponent,
    LitComponent,
    CanapeComponent,
    RangementComponent,
    ChambreAmiComponent,
    ChambreEnfantComponent,
    TerrasseComponent,
    ChambreParentalComponent,
    ChambreAdolescentComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
