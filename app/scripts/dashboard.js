const usersWrapper = document.getElementById(
    'usersWrapper'
);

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
| Fetch Users
|--------------------------------------------------------------------------
*/

const fetchUsers = async () => {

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

            `http://localhost:8000/api/v1/user/all?page=${page}&limit=${limit}`,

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
        | API Failed
        |--------------------------------------------------------------------------
        */

        if (!data.success) {

            loading = false;

            return;

        }

        /*
        |--------------------------------------------------------------------------
        | No Users Found
        |--------------------------------------------------------------------------
        */

        if (page === 1 && data.data.length === 0) {

            usersWrapper.innerHTML = `

                <div class="empty-state">

                    <h2>
                        No Users Found
                    </h2>

                    <p>
                        No registered users are currently available.
                    </p>

                </div>

            `;

            hasMore = false;

            loading = false;

            return;

        }

        /*
        |--------------------------------------------------------------------------
        | No More Users
        |--------------------------------------------------------------------------
        */

        if (data.data.length === 0) {

            hasMore = false;

            loading = false;

            return;

        }

        /*
        |--------------------------------------------------------------------------
        | Render Users
        |--------------------------------------------------------------------------
        */

        data.data.forEach(user => {

            usersWrapper.innerHTML += `

                <div
                    class="user-card"
                    onclick="sessions('${user._id}')"
                >

                    <div class="top">

                        <div class="avatar">

                            ${user.firstName.charAt(0)}

                        </div>

                        <div class="status ${user.admin ? 'admin' : 'user'}">

                            ${user.admin ? 'Admin' : 'User'}

                        </div>

                    </div>

                    <h2>

                        ${user.firstName} ${user.lastName}

                    </h2>

                    <p>

                        ${user.email}

                    </p>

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

        fetchUsers();

    }

});

/*
|--------------------------------------------------------------------------
| Initial Fetch
|--------------------------------------------------------------------------
*/

fetchUsers();

/*
|--------------------------------------------------------------------------
| Back Button
|--------------------------------------------------------------------------
*/

const backBtn = document.getElementById('backBtn');

backBtn.addEventListener('click', () => {

    window.location.href = 'home.html';

});

/*
|--------------------------------------------------------------------------
| Open Sessions Page
|--------------------------------------------------------------------------
*/

const sessions = (userId) => {

    window.location.href =
        `sessions.html?id=${userId}`;

};