export class FormModel {
     public formErrors: any = {
          login: {
               email: '',
               password: ''
          },
     };

     public validationMessage: any = {
          login: {
               email: {
                    required: 'Email is required.',
                    email: 'Enter valid email '
               },
               password: {
                    required: 'Password is required.',
                    pattern: 'Password must contain at least 8 characters (e.g., Ab@123456).'
               }
          },
     };
}