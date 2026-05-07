const sessionsWrapper = document.getElementById(
    'sessionsWrapper'
);

/*
|--------------------------------------------------------------------------
| Get User ID
|--------------------------------------------------------------------------
*/

const params = new URLSearchParams(
    window.location.search
);

const userId = params.get('id');

/*
|--------------------------------------------------------------------------
| Pagination Variables
|--------------------------------------------------------------------------
*/

let page = 1;

let limit = 9;

let loading = false;

let hasMore = true;

/*
|--------------------------------------------------------------------------
| Fetch Sessions
|--------------------------------------------------------------------------
*/

const fetchSessions = async () => {

    try {

        /*
        |--------------------------------------------------------------------------
        | Prevent Multiple Calls
        |--------------------------------------------------------------------------
        */

        if (loading || !hasMore) {

            return;

        }

        loading = true;

        /*
        |--------------------------------------------------------------------------
        | Token
        |--------------------------------------------------------------------------
        */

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

        /*
        |--------------------------------------------------------------------------
        | API Request
        |--------------------------------------------------------------------------
        */

        const response = await fetch(

            `http://localhost:8000/api/v1/session/user/${userId}?page=${page}&limit=${limit}`,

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
        | No Sessions Found
        |--------------------------------------------------------------------------
        */

        if (page === 1 && data.data.length === 0) {

            sessionsWrapper.innerHTML = `

                <div class="empty-state">

                    <h2>
                        No Sessions Found
                    </h2>

                    <p>
                        This user has not started any sessions yet.
                    </p>

                </div>

            `;

            hasMore = false;

            loading = false;

            return;

        }

        /*
        |--------------------------------------------------------------------------
        | No More Sessions
        |--------------------------------------------------------------------------
        */

        if (data.data.length === 0) {

            hasMore = false;

            loading = false;

            return;

        }

        /*
        |--------------------------------------------------------------------------
        | Render Sessions
        |--------------------------------------------------------------------------
        */

        data.data.forEach(session => {

            /*
            |--------------------------------------------------------------------------
            | Dates
            |--------------------------------------------------------------------------
            */

            const startDate = session.start
                ? new Date(session.start)
                : null;

            const endDate = session.end
                ? new Date(session.end)
                : null;

            /*
            |--------------------------------------------------------------------------
            | Format Main Date
            |--------------------------------------------------------------------------
            */

            const formattedDate = startDate

                ? startDate.toLocaleDateString(
                    'en-GB',
                    {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                    }
                )

                : '___';

            /*
            |--------------------------------------------------------------------------
            | Format Start Time
            |--------------------------------------------------------------------------
            */

            const startTime = startDate

                ? startDate.toLocaleTimeString(
                    'en-US',
                    {
                        hour: 'numeric',
                        minute: '2-digit'
                    }
                )

                : '___';

            /*
            |--------------------------------------------------------------------------
            | Format End Time
            |--------------------------------------------------------------------------
            */

            const endTime = endDate

                ? endDate.toLocaleTimeString(
                    'en-US',
                    {
                        hour: 'numeric',
                        minute: '2-digit'
                    }
                )

                : '___';

            /*
            |--------------------------------------------------------------------------
            | Format Duration
            |--------------------------------------------------------------------------
            */

            const totalSeconds = Number(
                session.duration
            ) || 0;

            const hours = Math.floor(
                totalSeconds / 3600
            );

            const minutes = Math.floor(
                (totalSeconds % 3600) / 60
            );

            const seconds = totalSeconds % 60;

            let durationText = '';

            /*
            |--------------------------------------------------------------------------
            | Hours + Minutes
            |--------------------------------------------------------------------------
            */

            if (hours > 0) {

                durationText = `${hours} hr`;

                if (minutes > 0) {

                    durationText +=
                        ` ${minutes} min`;

                }

            /*
            |--------------------------------------------------------------------------
            | Minutes + Seconds
            |--------------------------------------------------------------------------
            */

            } else if (minutes > 0) {

                durationText = `${minutes} min`;

                if (seconds > 0) {

                    durationText +=
                        ` ${seconds} sec`;

                }

            /*
            |--------------------------------------------------------------------------
            | Seconds
            |--------------------------------------------------------------------------
            */

            } else {

                durationText =
                    `${seconds} sec`;

            }

            /*
            |--------------------------------------------------------------------------
            | Render Card
            |--------------------------------------------------------------------------
            */

            sessionsWrapper.innerHTML += `

                <div class="session-card">

                    <div class="top">

                        <div class="date">

                            ${formattedDate}

                        </div>

                        <div class="status ${session.status}">

                            ${session.status}

                        </div>

                    </div>

                    <div class="duration">

                        ${durationText}

                    </div>

                    <div class="time-row">

                        <span>
                            Start
                        </span>

                        <strong>
                            ${startTime}
                        </strong>

                    </div>

                    <div class="time-row">

                        <span>
                            End
                        </span>

                        <strong>
                            ${endTime}
                        </strong>

                    </div>

                </div>

            `;

        });

        /*
        |--------------------------------------------------------------------------
        | Next Page
        |--------------------------------------------------------------------------
        */

        page++;

        loading = false;

    } catch (error) {

        console.log(error);

        loading = false;

    }

};

/*
|--------------------------------------------------------------------------
| Infinite Scroll
|--------------------------------------------------------------------------
*/

window.addEventListener('scroll', () => {

    /*
    |--------------------------------------------------------------------------
    | Bottom Reached
    |--------------------------------------------------------------------------
    */

    if (

        window.innerHeight + window.scrollY >=

        document.body.offsetHeight - 200

    ) {

        fetchSessions();

    }

});

/*
|--------------------------------------------------------------------------
| Initial Fetch
|--------------------------------------------------------------------------
*/

fetchSessions();

/*
|--------------------------------------------------------------------------
| Back Button
|--------------------------------------------------------------------------
*/

const backBtn = document.getElementById('backBtn');

backBtn.addEventListener('click', () => {

    window.location.href = 'dashboard.html';

});