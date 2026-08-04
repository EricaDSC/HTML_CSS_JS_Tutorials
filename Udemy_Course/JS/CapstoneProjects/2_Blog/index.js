import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
const date = new Date();
const month = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const today = date.getDate() + " " + month[date.getMonth()] + " " + date.getFullYear();

function BlogPost(title, author, created_on, body, link_to_image, category){
    this.author = author;
    this.title = title;
    this.created_on = created_on;
    this.body = body;
    this.synopsis = truncateWords(body);
    this.link_to_image = link_to_image;
    this.category = category;
};

function truncateWords(text) {

    const words = text.split(" ");

    if (words.length <= 25) {
        return text;
    }

    return words.slice(0, 25).join(" ") + "...";

}

let blog_posts = [];
const categories = new Set();

app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) =>{
  const data = {
    page_title : "Home",
    posts: blog_posts,
    tags: categories
  };
  res.render("index.ejs", data);
});


app.get("/posts/new", (req, res) =>{
    const data = {
        page_title : "New Post",
        posts:blog_posts,
        tags: categories,
        is_new: true,
        id: null
    };
    res.render("new_post.ejs", data);
});

app.get("/posts/:id/edit", (req, res) =>{
    const id = blog_posts[req.params.id];
    const data = {
        page_title : "Edit Post",
        posts:blog_posts,
        tags: categories,
        id: id,
        is_new: false
    };
    blog_posts[id] = new BlogPost(req.body.title, req.body.author, today, req.body.content, req.body.image, req.body.category);
    res.render("new_post.ejs", data);
});

app.delete("/posts/:id/delete", (req, res) =>{
    const id = blog_posts[req.params.id];
    const data = {
        page_title : "Home",
        posts:blog_posts,
        tags: categories,
        id: id
    };
    blog_posts.splice(id-1,id+1);
    res.render("index.ejs", data);
});

app.post("/posts", (req, res) =>{
  const data = {
    page_title : "Posts",
    posts:blog_posts,
    tags: categories
  };
  let new_post = new BlogPost(req.body.title, req.body.author, today, req.body.content, req.body.image, req.body.category);

  const tag = req.body.category
    .trim()
    .toLowerCase();
  categories.add(tag);
  
  blog_posts.push(new_post);
  console.log(blog_posts);
  res.render("index.ejs", data);
});


app.get("/posts/:id", (req, res) =>{
    const id =  Number(req.params.id);
    const data = {
        page_title : blog_posts[id].title,
        post: blog_posts[id],
        posts: blog_posts,
        tags: categories,
        id:id
    };
    res.render("posts.ejs", data);
});

app.get("/category/:category", (req, res) =>{
    const category =  req.params.category;
    
    let category_posts = [];

    blog_posts.forEach( n =>{
        if(n.category === category){
            category_posts.push(n);
        };
    });

    console.log(category_posts);

    const data = {
        page_title : category,
        posts: category_posts,
        tags: categories
    };
    res.render("category.ejs", data);
});


app.listen(port, () => {
  console.log(`Server running on port ${port}`);
  
  console.log(blog_posts);
  console.log("All categories:", blog_posts.map(post => post.category));
  

});
