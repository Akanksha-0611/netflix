import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './welcome/welcome.component';
import { LoginComponent } from './login/login.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { OnlyonnetflixComponent } from './navigatingcomponents/onlyonnetflix/onlyonnetflix.component';
import { FaqComponent } from './navigatingcomponents/faq/faq.component';
import { InvestorRelationsComponent } from './navigatingcomponents/investor-relations/investor-relations.component';
import { PrivacyComponent } from './navigatingcomponents/privacy/privacy.component';
import { SpeedtestComponent } from './navigatingcomponents/speedtest/speedtest.component';
import { HelpCentreComponent } from './navigatingcomponents/help-centre/help-centre.component';
import { JobsComponent } from './navigatingcomponents/jobs/jobs.component';
import { CookiepreferencesComponent } from './navigatingcomponents/cookiepreferences/cookiepreferences.component';
import { LegalnoticesComponent } from './navigatingcomponents/legalnotices/legalnotices.component';
import { AccountComponent } from './navigatingcomponents/account/account.component';
import { WaystowatchComponent } from './navigatingcomponents/waystowatch/waystowatch.component';
import { CorporateinformationComponent } from './navigatingcomponents/corporateinformation/corporateinformation.component';
import { MediacentreComponent } from './navigatingcomponents/mediacentre/mediacentre.component';
import { TermsofuseComponent } from './navigatingcomponents/termsofuse/termsofuse.component';
import { ContactusComponent } from './navigatingcomponents/contactus/contactus.component';


const routes: Routes = [
  {path:'welcome',component:WelcomeComponent},
  {path:'login',component:LoginComponent},
  {path:'onlyonnetflix',component:OnlyonnetflixComponent},
  {path:'faq',component:FaqComponent},
  {path:'investor-relations',component:InvestorRelationsComponent},
  {path:'privacy',component:PrivacyComponent},
  {path:'speedtest',component:SpeedtestComponent},
  {path:'help-centre',component:HelpCentreComponent},
  {path:'jobs',component:JobsComponent},
  {path:'cookieprefernces',component:CookiepreferencesComponent},
  {path:'legalnotices',component:LegalnoticesComponent},
  {path:'account',component:AccountComponent},
  {path:'waystowatch',component:WaystowatchComponent},
  {path:'corporateinformation',component:CorporateinformationComponent},
  {path:'mediacentre',component:MediacentreComponent},
  {path:'termsofuse',component:TermsofuseComponent},
  {path:'contactus',component:ContactusComponent},
  {path:'**',component:PagenotfoundComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
