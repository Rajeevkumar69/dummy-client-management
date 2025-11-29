import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormModel } from '../../../shared/models/form.model';
import { FormHelper } from '../../../shared/helpers/form.helper';
import { GlobalFormValidator } from '../../../shared/form-validators/global-form.validators';
import { AuthService } from '../../../shared/services/auth.service';
import { Router } from '@angular/router';

@Component({
     selector: 'app-login',
     templateUrl: './login.component.html',
     styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit {
     public loginForm: FormGroup = new FormGroup({});
     public formModel: FormModel;
     public formHelper: FormHelper;
     public formErrors: any;
     public validationMessage: any;
     public globalFormValidator: GlobalFormValidator;
     public passwordPattern = '^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,20}$';

     constructor(
          private _fb: FormBuilder,
          private _authService: AuthService,
          private router: Router
     ) {
          this.formModel = new FormModel();
          this.formHelper = new FormHelper();
          this.globalFormValidator = new GlobalFormValidator();
     }

     ngOnInit(): void {
          this.createLoginForm();
     }

     public createLoginForm() {
          this.loginForm = this._fb.group({
               email: ['', [Validators.required, Validators.email]],
               password: ['', [Validators.required, Validators.pattern(this.passwordPattern),]],
               remember: [false],
          });
          this.loadFormProperty('login');
     }

     public loadFormProperty(form: string) {
          this.formErrors = this.formModel.formErrors[form];
          this.validationMessage = this.formModel.validationMessage[form];
     }

     public displaySingleFormError(group: FormGroup) {
          this.formErrors = this.globalFormValidator.displaySingleFormError(group, this.formErrors, this.validationMessage);
     }

     public displayAllFormErrors(group: FormGroup) {
          this.formErrors = this.globalFormValidator.displayAllFormErrors(group, this.formErrors, this.validationMessage);
     }

     public login() {
          if (this.loginForm.valid) {
               const { email, password } = this.loginForm.value;
               const success = this._authService.login(email, password);

               if (success) {
                    this.router.navigate(['/home']);
               } else {
                    console.error('Invalid credentials');
               }
          } else {
               this.displayAllFormErrors(this.loginForm);
          }
     }

}
