import { Routes } from '@angular/router';
import { Login } from './pages/auth/login/login';

export const routes: Routes = [
    {
        path: '',
        component: Login,
        data: {title: "DECA | Crea tus DECA Gratis | Gestión documental inteligente y gratuita"}
    },
    {
        path: 'verify',
        loadComponent: () => import('./pages/auth/verify/verify').then(m => m.Verify),
        data: { title: 'Verify | Documento electrónico de Control Administrativo (DeCA)' }
    },
    // Dashboard
    {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard-layout/dashboard-layout').then(m => m.DashboardLayout),
        children: [
            {
                path: '',
                redirectTo: 'about-me',
                pathMatch: 'full'
            },
            {
                path: 'create-new-pdf-deca',
                loadComponent: () => import('./pages/dashboard/create-new-pdf-deca/create-new-pdf-deca').then(m => m.CreateNewPdfDeca),
                data: { title: 'Crear documento | Documento electrónico de Control Administrativo (DeCA)' }
            },
            {
                path: 'pdfs-deca',
                loadComponent: () => import('./pages/dashboard/pdfs-deca/pdfs-deca').then(m => m.PdfsDeca),
                data: { title: 'Mis documentos | Documento electrónico de Control Administrativo (DeCA)' }
            },
            {
                path: 'settings',
                loadComponent: () => import('./pages/dashboard/settings/settings').then(m => m.Settings),
                data: { title: 'Configuración | Documento electrónico de Control Administrativo (DeCA)' }
            },
            {
                path: 'about-me',
                loadComponent: () => import('./pages/dashboard/about-me/about-me').then(m => m.AboutMe),
                data: { title: 'Sobre el proyecto | Documento electrónico de Control Administrativo (DeCA)' }
            },
            {
                path: 'deca-detalle/:deca_id/:deca_numero',
                loadComponent: () => import('./pages/dashboard/deca-detalle/deca-detalle').then(m => m.DecaDetalle),
                data: { title: 'Deca detalle Id:deca_id Num:deca_numero' }
            },
            
        ]
    },
    // Cualquier ruta desconocida vuelve al inicio
    {
        path: '**',
        redirectTo: ''
    }
];

/*
ng generate component pages/auth/verify --standalone --skip-tests --type=component
ng generate service core/services/auth --skip-tests
*/