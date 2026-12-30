import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { PrivacyPolicyComponent } from './pages/privacy-policy/privacy-policy.component';
import { TermsConditionsComponent } from './pages/terms-conditions/terms-conditions.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    pathMatch: 'full',
    title: 'Krishna Construction | Bespoke Luxury Turnkey Homes & Villas | Gurugram & Delhi NCR'
  },
  {
    path: 'construction-cost-gurugram',
    loadComponent: () =>
      import('./pages/construction-cost-gurugram/construction-cost-gurugram.component').then(
        m => m.ConstructionCostGurugramComponent
      ),
    title: 'House Construction Cost in Gurugram 2026 (₹/sq.ft Guide) | Krishna Construction'
  },
  {
    path: 'luxury-villa-construction',
    loadComponent: () =>
      import('./pages/luxury-villa-construction/luxury-villa-construction.component').then(
        m => m.LuxuryVillaConstructionComponent
      ),
    title: 'Luxury Villa & Kothi Construction in Gurugram & Delhi NCR | Krishna Construction'
  },
  {
    path: 'home-renovation-gurugram',
    loadComponent: () =>
      import('./pages/home-renovation-gurugram/home-renovation-gurugram.component').then(
        m => m.HomeRenovationGurugramComponent
      ),
    title: 'Luxury Home Renovation & Retrofitting in Gurugram | Krishna Construction'
  },
  {
    path: 'privacy-policy',
    component: PrivacyPolicyComponent,
    title: 'Privacy Policy | Krishna Construction'
  },
  {
    path: 'terms-and-conditions',
    component: TermsConditionsComponent,
    title: 'Terms & Conditions | Krishna Construction'
  },
  { path: '**', redirectTo: '' }
];
