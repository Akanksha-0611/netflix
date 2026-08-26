import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { LoginComponent } from './login/login.component';
import { OnlyonnetflixComponent } from './navigatingcomponents/onlyonnetflix/onlyonnetflix.component';
import { FaqComponent } from './navigatingcomponents/faq/faq.component';
import { InvestorRelationsComponent } from './navigatingcomponents/investor-relations/investor-relations.component';
import { PrivacyComponent } from './navigatingcomponents/privacy/privacy.component';
import { SpeedtestComponent } from './navigatingcomponents/speedtest/speedtest.component';
import { HelpCentreComponent } from './navigatingcomponents/help-centre/help-centre.component';
import { JobsComponent } from './navigatingcomponents/jobs/jobs.component';
import { CookiepreferencesComponent } from './navigatingcomponents/cookiepreferences/cookiepreferences.component';
import { NavbarComponent } from './commoncomponents/navbar/navbar.component';
import { FooterComponent } from './commoncomponents/footer/footer.component';
import { HeroSectionComponent } from './navigatingcomponents/onlyonnetflix/hero-section/hero-section.component';
import { YournextwatchComponent } from './navigatingcomponents/onlyonnetflix/yournextwatch/yournextwatch.component';
import { KDramasComponent } from './navigatingcomponents/onlyonnetflix/k-dramas/k-dramas.component';
import { IndianTvDramasComponent } from './navigatingcomponents/onlyonnetflix/indian-tv-dramas/indian-tv-dramas.component';
import { AwardWinningTvShowsComponent } from './navigatingcomponents/onlyonnetflix/award-winning-tv-shows/award-winning-tv-shows.component';
import { HollywoodMoviesComponent } from './navigatingcomponents/onlyonnetflix/hollywood-movies/hollywood-movies.component';
import { InternationalTvShowsComponent } from './navigatingcomponents/onlyonnetflix/international-tv-shows/international-tv-shows.component';
import { UsTvShowsComponent } from './navigatingcomponents/onlyonnetflix/us-tv-shows/us-tv-shows.component';
import { HindiLanguageMoviesComponent } from './navigatingcomponents/onlyonnetflix/hindi-language-movies/hindi-language-movies.component';
import { ComedyMoviesComponent } from './navigatingcomponents/onlyonnetflix/comedy-movies/comedy-movies.component';
import { MadeInIndiaComponent } from './navigatingcomponents/onlyonnetflix/made-in-india/made-in-india.component';
import { CrimeTvShowsComponent } from './navigatingcomponents/onlyonnetflix/crime-tv-shows/crime-tv-shows.component';
import { SuspensefulMoviesComponent } from './navigatingcomponents/onlyonnetflix/suspenseful-movies/suspenseful-movies.component';
import { FantasyTvShowsComponent } from './navigatingcomponents/onlyonnetflix/fantasy-tv-shows/fantasy-tv-shows.component';

@NgModule({
  declarations: [
    AppComponent,
    WelcomeComponent,
    PagenotfoundComponent,
    LoginComponent,
    OnlyonnetflixComponent,
    FaqComponent,
    InvestorRelationsComponent,
    PrivacyComponent,
    SpeedtestComponent,
    HelpCentreComponent,
    JobsComponent,
    CookiepreferencesComponent,
    NavbarComponent,
    FooterComponent,
    HeroSectionComponent,
    YournextwatchComponent,
    KDramasComponent,
    IndianTvDramasComponent,
    AwardWinningTvShowsComponent,
    HollywoodMoviesComponent,
    InternationalTvShowsComponent,
    UsTvShowsComponent,
    HindiLanguageMoviesComponent,
    ComedyMoviesComponent,
    MadeInIndiaComponent,
    CrimeTvShowsComponent,
    SuspensefulMoviesComponent,
    FantasyTvShowsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
