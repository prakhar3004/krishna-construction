import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThreeStageComponent } from '../../components/three-stage/three-stage.component';
import { PackagesAndModelsComponent } from '../../components/packages-and-models/packages-and-models.component';
import { RenovationVisualizerComponent } from '../../components/renovation-visualizer/renovation-visualizer.component';
import { CostCalculatorComponent } from '../../components/cost-calculator/cost-calculator.component';
import { ProjectsShowcaseComponent } from '../../components/projects-showcase/projects-showcase.component';
import { EngineeringStandardsComponent } from '../../components/engineering-standards/engineering-standards.component';
import { ContactSectionComponent } from '../../components/contact-section/contact-section.component';
import { FaqSectionComponent } from '../../components/faq-section/faq-section.component';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    ThreeStageComponent,
    PackagesAndModelsComponent,
    RenovationVisualizerComponent,
    CostCalculatorComponent,
    ProjectsShowcaseComponent,
    EngineeringStandardsComponent,
    ContactSectionComponent,
    FaqSectionComponent
  ],
  template: `
    <!-- 1. Hero & Private Quote / 3D Blueprint -->
    <app-three-stage></app-three-stage>

    <!-- 2. Material Partners, Services, Contract Models & Packages -->
    <app-packages-and-models></app-packages-and-models>

    <!-- 3. Before & After Transformations -->
    <app-renovation-visualizer></app-renovation-visualizer>

    <!-- 4. Interactive Plot Construction Cost Estimator -->
    <app-cost-calculator></app-cost-calculator>

    <!-- 5. Verified Site Archive (29 Field Photos with Lightbox) -->
    <app-projects-showcase></app-projects-showcase>

    <!-- 6. Engineering Standards & Statutory Compliance -->
    <app-engineering-standards></app-engineering-standards>

    <!-- 7. Direct Consultation & Plot Inquiry -->
    <app-contact-section></app-contact-section>

    <!-- 8. Frequently Asked Questions -->
    <app-faq-section></app-faq-section>
  `
})
export class HomeComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'Krishna Construction | Bespoke Luxury Turnkey Homes & Villas | Gurugram & Delhi NCR',
      description: 'Krishna Construction by Master Builder Naveen Sharma. Bespoke luxury homes, turnkey villas, independent floors, architectural planning, and structural renovations across Gurugram & Delhi NCR. Transparent Cost-Plus billing from ₹1,850/sq.ft.',
      path: '/'
    });
  }
}
