import { Routes } from "@angular/router";
import { ManufacturersList } from "./components/manufacturers-list/manufacturers-list";

export const MANUFACTURERS_ROUTES: Routes = [
  {
    path: '',
    component: ManufacturersList,
  },
];