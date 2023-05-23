import {NgModule} from '@angular/core';
import {Route, RouterModule} from '@angular/router';
import {AuthorityRoleIndexComponent} from './authority-role-index/authority-role-index.component';

const routes = [{
  path: '',
  component: AuthorityRoleIndexComponent
}] as Route[];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [
    RouterModule
  ]
})
export class AuthorityRoleRoutingModule {
}
