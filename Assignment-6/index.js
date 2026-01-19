// const fetchData  =  ()=>{
//     return new Promise((res,rej)=>{
//         setTimeout(async () => {
//             const response = await fetch("https://jsonplaceholder.typicode.com/posts")
//             const data  = await response.json()
//              res(data)
//         }, 2000);
//     })
// }

const fetchData = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    return await res.json()
}
const posts_ids = new Set();
const fetchPosts = async () => {
    const postContainer = document.querySelector('.post-list');

    postContainer.innerHTML = "<h1>Loading...</h1>"

    try {
        let data = await fetchData();

        postContainer.innerHTML = '';

        if (data.length) {
            setTimeout(() => {
                data.forEach(element => {

                    if (posts_ids.has(element.id)) return;

                    posts_ids.add(element.id);

                    postContainer.innerHTML += `
                        <div class="post card-border">
                            <em>${element.id}</em>
                            <b class="post-title"> ${element.title} </b>
                            <p class="post-body">${element.body}</p>
                        </div>`
                });
            }, 3000);
        }
        else
            postContainer.innerHTML = 'No posts found';
    } catch (err) {
        postContainer.innerHTML = `Error while fetching posts: ${err}`;
    }
}

fetchPosts()
// fetchPosts()

const refresh_btn = document.getElementById('refresh-btn');
refresh_btn.addEventListener('click', () => window.location.reload());