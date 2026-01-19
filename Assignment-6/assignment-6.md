## Part D: Answers

### Answer 16

```
  data = data.splice(0, 10);
```

- We can display first 10 records by using array's splice method.

---

### Answer 17

```html
<button class="refresh-btn" id="refresh-btn">Refresh</button>
```

```css
.refresh-btn {
    padding: 12px 20px;
    background-color: white;
    font-weight: 700;
    font-size: 18px;
    border: 2px solid gray;
    border-radius: 0.3rem;
    margin-block: 1rem;
    transition: 0.3s ease-in-out;
}

.refresh-btn:hover {
    padding-right: 50px;
    cursor: pointer;
    border-top-right-radius: 1rem;
    border-bottom-right-radius: 1rem;
    border: 2px solid steelblue;
    background-color: rgb(243, 246, 249);
}
```

```js
const refresh_btn = document.getElementById('refresh-btn');
refresh_btn.addEventListener('click', () => window.location.reload());
```

---

### Answer 18

```js
data.forEach(element => {
    postContainer.innerHTML += `<div class="post">
        <b class="post-title"> ${element.title} </b>
        <p class="post-body">${element.body}</p>
    </div>`
});
```

```css
.post-body {
    color: gray;
}
```

---

### Answer 19

```js
try{
    let data  = await fetchData();
    data = data.splice(0, 10);
    postContainer.innerHTML = '';
    data.forEach(element => {
        // console.log(element)
        postContainer.innerHTML += `<div class="post">
            <b class="post-title"> ${element.title} </b>
            <p class="post-body">${element.body}</p>
        </div>`
    });

    console.log("Posts loaded successfully");
} catch(err){
    console.log(err)
}
```

---

### Answer 20

```js
try{
    let data  = await fetchData();

    postContainer.innerHTML = '';

    if(data.length)
        data.forEach(element => {
            // console.log(element)
            postContainer.innerHTML += `<div class="post">
                <b class="post-title"> ${element.title} </b>
                <p class="post-body">${element.body}</p>
            </div>`
        });
    else
        postContainer.innerHTML = 'No posts found';
} catch(err){
    postContainer.innerHTML = `Error while fetching posts: ${err}`;
}
```

---

### Answer 21

```js
try{
    let data  = await fetchData();

    postContainer.innerHTML = '';

    if(data.length) {
        setTimeout(() => {
            data.forEach(element => {
                // console.log(element)
                postContainer.innerHTML += `<div class="post">
                    <b class="post-title"> ${element.title} </b>
                    <p class="post-body">${element.body}</p>
                </div>`
            });
        }, 3000)
    }
    else
        postContainer.innerHTML = 'No posts found';
} catch(err){
    postContainer.innerHTML = `Error while fetching posts: ${err}`;
}
```

---

### Answer 22

```js
data.forEach(element => {
    postContainer.innerHTML += `<div class="post">
    <em>${element.id}</em>
    <b class="post-title"> ${element.title} </b>
    <p class="post-body">${element.body}</p>
</div>`
});
```

---

### Answer 23

```css
.card-border {
    border: 2px solid steelblue;
}
```

```js
data.forEach(element => {
    postContainer.innerHTML += `<div class="post card-border">
    <em>${element.id}</em>
    <b class="post-title"> ${element.title} </b>
    <p class="post-body">${element.body}</p>
</div>`
});
```

---

### Answer 24

- To prevent duplicate rendering we can create a set of ids which will store all post's id which have been rendered.
- Later when we are rendering posts we can check if the post id exist inside the set and if it exist we will return otherwise we will add its id to the set and render that id.

```js
// Out of fetchPosts()
const posts_ids = new Set();

// inside where we render post
 data.forEach(element => {
                    
    if(posts_ids.has(element.id)) return;

    posts_ids.add(element.id);

    postContainer.innerHTML += `<div class="post card-border">
        <em>${element.id}</em>
        <b class="post-title"> ${element.title} </b>
        <p class="post-body">${element.body}</p>
    </div>`
});
```

---

### Answr 25
