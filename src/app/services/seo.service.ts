import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';

export interface RouteSeoMeta {
  title: string;
  description: string;
  path: string;
  image?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  readonly siteOrigin = 'https://krishnaconstructiondelhincr.com';

  update(config: RouteSeoMeta): void {
    const cleanPath = config.path.startsWith('/') ? config.path : `/${config.path}`;
    const canonicalUrl = `${this.siteOrigin}${cleanPath === '/' ? '/' : cleanPath}`;
    const ogImage = config.image
      ? (config.image.startsWith('http') ? config.image : `${this.siteOrigin}/${config.image.replace(/^\//, '')}`)
      : `${this.siteOrigin}/images/og-image.jpg`;

    this.title.setTitle(config.title);
    this.meta.updateTag({ name: 'description', content: config.description });
    this.meta.updateTag({ property: 'og:title', content: config.title });
    this.meta.updateTag({ property: 'og:description', content: config.description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:image', content: ogImage });
    this.meta.updateTag({ name: 'twitter:title', content: config.title });
    this.meta.updateTag({ name: 'twitter:description', content: config.description });
    this.meta.updateTag({ name: 'twitter:image', content: ogImage });

    let link = this.doc.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);
  }
}
