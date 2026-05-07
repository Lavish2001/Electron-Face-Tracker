const { ipcRenderer } = require('electron');

const sessionCard = document.getElementById('sessionCard');

const welcomeText = document.getElementById('welcomeText');

const logoutBtn = document.getElementById('logoutBtn');

/*
|--------------------------------------------------------------------------
| Fetch User
|--------------------------------------------------------------------------
*/

const getUser = async () => {

    const token = localStorage.getItem('token');

    /*
    |--------------------------------------------------------------------------
    | No Token
    |--------------------------------------------------------------------------
    */

    if (!token) {

        window.location.href = 'login.html';

        return;

    }

    try {

        const response = await fetch(

            'http://localhost:8000/api/v1/user/me',

            {

                method: 'GET',

                headers: {

                    'Content-Type': 'application/json',

                    Authorization: `Bearer ${token}`

                }

            }

        );

        const data = await response.json();

        /*
        |--------------------------------------------------------------------------
        | Invalid Token
        |--------------------------------------------------------------------------
        */

        if (!data.success) {

            localStorage.removeItem('token');

            window.location.href = 'login.html';

            return;

        }

        /*
        |--------------------------------------------------------------------------
        | Welcome Text
        |--------------------------------------------------------------------------
        */

        welcomeText.innerHTML = `
            Welcome <span>${data.data.firstName} ${data.data.lastName}</span>
        `;

        /*
        |--------------------------------------------------------------------------
        | Admin UI
        |--------------------------------------------------------------------------
        */

        if (data.data.admin) {

            sessionCard.innerHTML = `

                <button id="statsBtn">

                    <span class="pulse"></span>

                    <span class="button-text">
                        Dashboard
                    </span>

                </button>

            `;

            /*
            |--------------------------------------------------------------------------
            | Stats Event
            |--------------------------------------------------------------------------
            */

            const statsBtn = document.getElementById('statsBtn');

            statsBtn.addEventListener('click', async () => {
                window.location.href = 'dashboard.html';
            });

        }

        /*
        |--------------------------------------------------------------------------
        | User UI
        |--------------------------------------------------------------------------
        */

        else {

            sessionCard.innerHTML = `

                <button id="startBtn">

                    <span class="pulse"></span>

                    <span class="button-text">
                        Start Session
                    </span>

                </button>

            `;

            /*
            |--------------------------------------------------------------------------
            | Start Session Event
            |--------------------------------------------------------------------------
            */

            const startBtn = document.getElementById('startBtn');

            startBtn.addEventListener(

                'click',

                startSession

            );

        }

    } catch (error) {

        console.log(error);

    }

};

getUser();

/*
|--------------------------------------------------------------------------
| Toast Function
|--------------------------------------------------------------------------
*/

const showToast = (message) => {

    const toast = document.getElementById('toast');

    toast.innerText = message;

    toast.classList.add('show');

    setTimeout(() => {

        toast.classList.remove('show');

    }, 3000);

};

/*
|--------------------------------------------------------------------------
| Start Session
|--------------------------------------------------------------------------
*/

const startSession = async () => {

    const token = localStorage.getItem('token');

    /*
    |--------------------------------------------------------------------------
    | No Token
    |--------------------------------------------------------------------------
    */

    if (!token) {

        window.location.href = 'login.html';

        return;

    }

    try {

        const startBtn = document.getElementById('startBtn');

        /*
        |--------------------------------------------------------------------------
        | Disable Button
        |--------------------------------------------------------------------------
        */

        startBtn.disabled = true;
        logoutBtn.disabled = true;


        /*
        |--------------------------------------------------------------------------
        | Create Session API
        |--------------------------------------------------------------------------
        */

        const response = await fetch(

            'http://localhost:8000/api/v1/session/create',

            {

                method: 'POST',

                headers: {

                    'Content-Type': 'application/json',

                    Authorization: `Bearer ${token}`

                }

            }

        );

        const data = await response.json();

        /*
        |--------------------------------------------------------------------------
        | API Failed
        |--------------------------------------------------------------------------
        */

        if (!data.success) {

            startBtn.disabled = false;
            logoutBtn.disabled = false;

            console.log(data.message);

            showToast(data.message);

            return;

        }

        /*
        |--------------------------------------------------------------------------
        | Session Already Completed
        |--------------------------------------------------------------------------
        */

        if (data.data.status === 'complete') {

            startBtn.disabled = false;
            logoutBtn.disabled = false;

            showToast('Session already completed');

            return;

        }

        /*
        |--------------------------------------------------------------------------
        | Success
        |--------------------------------------------------------------------------
        */

        showToast('Session started successfully');

        /*
        |--------------------------------------------------------------------------
        | Store Duration
        |--------------------------------------------------------------------------
        */

        localStorage.setItem(

            'duration',

            data.data.duration

        );

        /*
        |--------------------------------------------------------------------------
        | Open Camera Window
        |--------------------------------------------------------------------------
        */

        ipcRenderer.send('start-camera');

        /*
        |--------------------------------------------------------------------------
        | Button Text
        |--------------------------------------------------------------------------
        */

    } catch (error) {

        console.log(error);

        showToast(error.message);

    }

};

/*
|--------------------------------------------------------------------------
| Logout
|--------------------------------------------------------------------------
*/

logoutBtn.addEventListener('click', () => {

    /*
    |--------------------------------------------------------------------------
    | Clear Storage
    |--------------------------------------------------------------------------
    */

    localStorage.removeItem('token');

    localStorage.removeItem('duration');

    /*
    |--------------------------------------------------------------------------
    | Redirect
    |--------------------------------------------------------------------------
    */

    window.location.href = 'login.html';

});

/*
|--------------------------------------------------------------------------
| Enable Buttons Event
|--------------------------------------------------------------------------
*/

ipcRenderer.on(

    'buttons-enabled',

    () => {

        /*
        |--------------------------------------------------------------------------
        | Start Button
        |--------------------------------------------------------------------------
        */

        const startBtn =
            document.getElementById(
                'startBtn'
            );

        if (startBtn) {

            startBtn.disabled = false;

            startBtn.innerText =
                'Start Session';

        }

        /*
        |--------------------------------------------------------------------------
        | Logout Button
        |--------------------------------------------------------------------------
        */

        logoutBtn.disabled = false;

        /*
        |--------------------------------------------------------------------------
        | Success Message
        |--------------------------------------------------------------------------
        */

        showToast(
            'Session completed successfully'
        );

    }

);