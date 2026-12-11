import { Routes } from '@angular/router';
import { List } from './monitors/list/list';
import { Form } from './monitors/form/form';
import { Detail } from './monitors/detail/detail';
import { NotFound } from './monitors/not-found/not-found';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'monitors',
        pathMatch:'full'
    },
    {
        path:'monitors',
        component:List
    },
    {
        path:'monitors/new',
        component:Form
    },
    {
        path:'monitors/:id',
        component:Detail
    },
    {
        path:'**',
        component:NotFound
    }
];
