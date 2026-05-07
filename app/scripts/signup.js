document
  .getElementById('loginBtn')
  .addEventListener('click', () => {

    window.location.href = 'login.html';

  });

const passwordInput = document.getElementById('password');

const togglePassword = document.getElementById('togglePassword');

togglePassword.addEventListener('click', () => {

  /*
  |--------------------------------------------------------------------------
  | Toggle Password Visibility
  |--------------------------------------------------------------------------
  */

  if (passwordInput.type === 'password') {

    passwordInput.type = 'text';

    togglePassword.innerText = '🙈';

  } else {

    passwordInput.type = 'password';

    togglePassword.innerText = '👁️';

  }

});

const showToast = (message) => {

  const toast = document.getElementById('toast');

  toast.innerText = message;

  toast.classList.add('show');

  setTimeout(() => {

    toast.classList.remove('show');

  }, 3000);

};

const clearInputs = () => {

  const inputs = document.querySelectorAll('input');

  inputs.forEach((input) => {

    input.value = '';

  });

};

const signupForm = document.querySelector('.signup-form');

signupForm.addEventListener('submit', async (e) => {

  e.preventDefault();

  /*
  |--------------------------------------------------------------------------
  | Get Input Values
  |--------------------------------------------------------------------------
  */

  const firstName = document.getElementById('firstName').value;

  const lastName = document.getElementById('lastName').value;

  const email = document.getElementById('email').value;

  const password = document.getElementById('password').value;

  if (!firstName || !lastName || !email || !password) return showToast("Please fill all required fields");

  /*
  |--------------------------------------------------------------------------
  | API Request
  |--------------------------------------------------------------------------
  */

  try {

    const response = await fetch(
      'http://localhost:8000/api/v1/user/signup',
      {

        method: 'POST',

        headers: {
          'Content-Type': 'application/json'
        },

        body: JSON.stringify({

          firstName,

          lastName,

          email,

          password

        })

      }
    );

    const data = await response.json();

    /*
    |--------------------------------------------------------------------------
    | Success
    |--------------------------------------------------------------------------
    */

    if (data.success) {

      /*
      |--------------------------------------------------------------------------
      | Store Token
      |--------------------------------------------------------------------------
      */

      localStorage.setItem('token', data.token);

      console.log('Signup Success');

      console.log(data);

      clearInputs();

      /*
      |--------------------------------------------------------------------------
      | Redirect
      |--------------------------------------------------------------------------
      */

      window.location.href = 'home.html';

    } else {

      console.log(data.message);
      showToast(data.message);
      clearInputs();

    }

  } catch (error) {

    console.log(error);
    showToast(error.message);
    clearInputs();

  }

});