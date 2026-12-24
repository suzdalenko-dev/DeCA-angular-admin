import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Request } from '../../../core/services/requests';
import { Environment } from '../../../core/services/environment';
import { IDecaDetail } from '../../../core/services/interfaces';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  imports: [RouterLink],
  selector: 'app-deca-detalle',
  styleUrl: './deca-detalle.css',
  templateUrl: './deca-detalle.html',
})

export class DecaDetalle implements OnInit {

  constructor( 
    private request: Request, 
    private route: ActivatedRoute, 
    private sanitizer: DomSanitizer
  ) {}

  pdfSafeUrl() {
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.pdfUrl());
  }

  loader_state = signal<boolean>(true);
  deca         = signal<IDecaDetail | null>(null);
  pdfUrl       = signal<string>(Environment.host);
  qrUrl        = signal<string>(Environment.host);


  item    = {
    decaNum: '',
    id: 0,
    createdAt: '',
    transportDate: ''
  }


  id     = signal('')

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const userId   = Number(params.get('user_id'));
      const decaNun  = Number(params.get('deca_num'));
      const decaId   = Number(params.get('deca_id'));
      document.title = `${userId}/${decaNun}/${decaId}`;

      void this.loadDeca(decaId);
    });
  }

  private async loadDeca(decaId: number): Promise<void> {
    try {
      this.deca.set(null);
      const r = await this.request.suzdalPost<{deca: any}>('get_deca_by_id', { id: decaId });
      if(r && r.deca){
        this.loader_state.set(false);
        this.deca.set(r.deca);
      }

      console.log( r.deca )
      console.log(Environment.host+r.deca.decaUrl)

      this.pdfUrl.set(Environment.host+r.deca.decaUrl);
      this.qrUrl.set(Environment.host+r.deca.decaUrl.replace('pdf', 'png'));

    } catch (e: unknown) {
     // console.error('ERROR CARGANDO DECA:', e);
     // this.error.set(e instanceof Error ? e.message : 'Error cargando el documento DECA.');
    }
    finally {
      // this.loading.set(false);
    }
  }

  // ABRIR PDF EN OTRA PESTAÑA

  openPdf(): void {
    const url = this.pdfUrl();
    if (!url) return;
    window.open(url, '_blank');
  }


  // DESCARGAR PDF O QR

  async downloadFile(url: string): Promise<void> {
  try {
    if (!url) { throw new Error('No existe la dirección del archivo.');}

    const response = await fetch(url);
    if (!response.ok) { throw new Error(`Error descargando archivo: HTTP ${response.status}`);}

    const blob      = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const filename  = decodeURIComponent(new URL(url).pathname.split('/').pop() || 'documento');

    const link    = document.createElement('a');
    link.href     = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => { URL.revokeObjectURL(objectUrl);}, 1000);

  } catch (e: unknown) {
    console.error('ERROR DESCARGANDO ARCHIVO:', e);
    alert(e instanceof Error ? e.message : 'Error descargando el archivo.');
  }
}

}
