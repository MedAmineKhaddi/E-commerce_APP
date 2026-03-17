import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ProductComponent } from './product/product.component';
import { ContactComponent } from './contact/contact.component';
import { BlogComponent } from './blog/blog.component';
import { BedroomComponent } from './bedroom/bedroom.component';
import { LivingroomComponent } from './livingroom/livingroom.component';
import { RideauComponent } from './rideau/rideau.component';
import { RangementComponent } from './rangement/rangement.component';
import { CanapeComponent } from './canape/canape.component';
import { LitComponent } from './lit/lit.component';
import { ChaiseComponent } from './chaise/chaise.component';
import { ChambreParentalComponent } from './chambre-parental/chambre-parental.component';
import { ChambreEnfantComponent } from './chambre-enfant/chambre-enfant.component';
import { ChambreAmiComponent } from './chambre-ami/chambre-ami.component';
import { ChambreAdolescentComponent } from './chambre-adolescent/chambre-adolescent.component';
import { TerrasseComponent } from './terrasse/terrasse.component';

const routes: Routes = [
  {path : 'home', component : HomeComponent},
  {path : '', redirectTo : 'home', pathMatch : 'full'},
  {path : 'about',component : AboutComponent},
  {path : 'product' , component : ProductComponent},
  {path : 'contact',component : ContactComponent},
  {path : 'blog' , component: BlogComponent},
  {path : 'bedroom' , component : BedroomComponent},
  {path : 'livingroom' , component : LivingroomComponent},
  {path : 'rideau' , component : RideauComponent},
  {path : 'rangement' , component : RangementComponent},
  {path : 'canape' , component : CanapeComponent},
  {path : 'lit' , component : LitComponent},
  {path : 'chaise' , component : ChaiseComponent},
  {path : 'ChambreParentale' , component : ChambreParentalComponent},
  {path : 'ChambreEnfant' , component : ChambreEnfantComponent},
  {path : 'ChambreAdolescent' , component : ChambreAdolescentComponent},
  {path : 'ChambreAmis' , component : ChambreAmiComponent},
  {path : 'terrasse' , component : TerrasseComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
