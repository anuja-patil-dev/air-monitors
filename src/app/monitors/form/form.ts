
import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MonitorsService } from '../service/monitors-service';
import { Monitor } from '../monitor.model';
import { Card } from '../../shared/card/card';

@Component({
  imports: [ReactiveFormsModule,Card],
  selector: 'app-form',
  styleUrl: './form.scss',
  templateUrl: './form.html',
})
export class Form implements AfterViewInit {
 saving:boolean=false
 error:string=''
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private monitorService: MonitorsService
  ) {
    this.monitorForm = this.fb.group({
      name: ['', [
        Validators.required,
        Validators.minLength(3)
      ]],

      location: ['', Validators.required],

      installedOn: ['', Validators.required],

      online: [true],

      pm25: [null as number | null, [
        Validators.min(0),
        Validators.max(1000)
      ]]
    });
  }

  @ViewChild('nameInput')
  nameInput!: ElementRef<HTMLInputElement>;

  monitorForm;

  ngAfterViewInit(): void {
    this.nameInput.nativeElement.focus();
  }

async onSave(): Promise<void> {
  if (this.monitorForm.invalid) {
    this.monitorForm.markAllAsTouched();
    return;
  }

  const formValue = this.monitorForm.getRawValue();

  const monitor: Omit<Monitor, 'id'> = {
    name: formValue.name!,
    location: formValue.location!,
    installedOn: formValue.installedOn!,
    online: formValue.online!,
    pm25: formValue.pm25,
    lastSyncAt: null
  };
try{
  this.saving=true
 await this.monitorService.create(monitor);
this.saving=false
  this.router.navigate(['/monitors']);
}
catch{

this.error='Could not save. Try again'
}
finally{
  this.saving=false
}
}

  onCancel(): void {
    this.router.navigate(['/monitors']);
  }
}
